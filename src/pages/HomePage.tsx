import { trpc } from "@/providers/trpc";
import { Link } from "react-router";
import {
  ArrowRight,
  Download,
  Bug,
  Database,
  Shield,
  FlaskConical,
  Zap,
  AlertTriangle,
  HardDrive,
  Lock,
  Code2,
  TrendingDown,
  Layers,
  Server,
} from "lucide-react";

const coreFeatures = [
  {
    icon: Download,
    title: "RoboMoat SDK",
    desc: "本地化加密测试容器，企业在自己的服务器上运行压力测试脚本，核心模型权重不出本地",
    link: "/sdk",
    color: "#E5352E",
  },
  {
    icon: Bug,
    title: "get_failure_modes()",
    desc: "核心API：返回所有可能的物理失效模式与临界点，帮助企业在发布前识别安全风险",
    link: "/api-docs",
    color: "#F59E0B",
  },
  {
    icon: Database,
    title: "物理临界值数据库",
    desc: "采集失控相变点数据：角加速度突变、电机扭矩峰值、控制频率掉帧率、失效特征向量",
    link: "/edge-cases",
    color: "#10B981",
  },
];

const differentiation = [
  { platform: "Isaac Sim / Gazebo", role: "训练场", goal: "训练与仿真", api: "step(), get_reward()", data: "成功轨迹、视觉特征" },
  { platform: "GitHub", role: "代码仓库", goal: "代码与模型共享", api: "git push / pull", data: "源代码、模型权重" },
  { platform: "RoboMoat", role: "安全测试平台", goal: "失控检测与风险评估", api: "get_failure_modes()", data: "物理临界值、失效边界", highlight: true },
];

const dataTypes = [
  { icon: Zap, label: "角加速度突变", desc: "失控前一瞬间的关节角加速度异常跳变值", unit: "rad/s^2" },
  { icon: HardDrive, label: "电机扭矩峰值", desc: "执行器在失效临界点的最大扭矩输出", unit: "Nm" },
  { icon: Server, label: "控制频率掉帧", desc: "主控环路频率的突然下降比例", unit: "%" },
  { icon: AlertTriangle, label: "决策延迟跳变", desc: "决策层响应时间的急剧增加", unit: "ms" },
  { icon: Lock, label: "失效特征向量", desc: "导致失控的特定传感器读数组合签名", unit: "vector" },
];

const edgeCaseCategories = [
  {
    title: "环境极端场景",
    icon: Layers,
    color: "#3B82F6",
    cases: ["强光直射/低照度频闪", "高浓度水雾/烟雾干扰", "动态运动模糊", "温度骤变(-20°C~60°C)"],
  },
  {
    title: "硬件失效场景",
    icon: HardDrive,
    color: "#E5352E",
    cases: ["电机瞬时过热降频", "关节力矩传感器零点漂移", "通信总线高延迟/丢包", "电源电压跌落"],
  },
  {
    title: "物理交互边界",
    icon: AlertTriangle,
    color: "#F59E0B",
    cases: ["超低摩擦系数冰面", "柔性物体缠绕", "非刚性地面沉降", "意外外力冲击"],
  },
];

const sdkFeatures = [
  { icon: Lock, title: "本地运行", desc: "加密容器在企业自有服务器执行，模型权重不出域" },
  { icon: Shield, title: "脱敏上传", desc: "仅回传结构化的失效特征数据，零知识产权泄露风险" },
  { icon: Zap, title: "物理临界值", desc: "自动采集从可控到失控的相变点数据" },
  { icon: Code2, title: "MuJoCo兼容", desc: "原生支持MuJoCo/Isaac Sim物理引擎插件" },
];

export function HomePage() {
  const { data: dsStats } = trpc.dataset.publicStats.useQuery();
  const { data: testStats } = trpc.test.stats.useQuery();

  return (
    <div>
      {/* Hero - 风险对冲工具定位 */}
      <section className="relative pt-16 pb-12 bg-[#08090A] overflow-hidden">
        {/* Background pattern */}
        <div className="absolute inset-0 opacity-[0.03]" style={{ backgroundImage: "radial-gradient(circle at 1px 1px, #E5352E 1px, transparent 0)", backgroundSize: "40px 40px" }} />

        <div className="relative mx-auto max-w-7xl px-4 lg:px-6">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-[#E5352E]/10 border border-[#E5352E]/20 rounded-full mb-5">
              <span className="w-1.5 h-1.5 rounded-full bg-[#E5352E] animate-pulse" />
              <span className="text-[10px] font-medium text-[#E5352E]">开源 · 中立 · 标准化</span>
            </div>
            <h1 className="text-3xl sm:text-4xl font-bold text-[#F0F1F3] mb-4 leading-tight">
              具身智能安全测试
            </h1>
            <p className="text-sm text-[#9BA3AF] mb-6 max-w-xl leading-relaxed">
              面向机器人企业与研究实验室的标准化安全测试平台。提供本地化 SDK、
              开源测试场景库与行业测评基准，帮助你在产品发布前发现潜在的失控风险。
              测试在本地完成，模型数据不出域，仅脱敏后的物理临界值可选择性回传至开源数据库。
            </p>
            <div className="flex flex-wrap gap-3 mb-8">
              <Link to="/sdk" className="inline-flex items-center gap-2 px-5 py-2.5 bg-[#E5352E] hover:bg-[#B82A24] text-white text-sm font-semibold rounded-lg transition-all">
                <Download className="h-4 w-4" /> 下载 SDK
              </Link>
              <Link to="/api-docs" className="inline-flex items-center gap-2 px-5 py-2.5 border border-[#2A2E35] hover:border-[#6B7280] text-[#F0F1F3] text-sm font-medium rounded-lg transition-all">
                <Code2 className="h-4 w-4" /> API 文档
              </Link>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              {[
                { value: testStats?.totalScenarios ?? 0, label: "失效测试场景", color: "#E5352E" },
                { value: dsStats?.total ?? 0, label: "物理临界值数据集", color: "#F59E0B" },
                { value: testStats?.totalResults ?? 0, label: "已完成风险评估", color: "#10B981" },
                { value: testStats?.totalIncidents ?? 0, label: "失控事件记录", color: "#8B5CF6" },
              ].map((s) => (
                <div key={s.label} className="bg-[#111318] border border-[#2A2E35] rounded-xl p-3">
                  <p className="text-lg font-bold font-mono" style={{ color: s.color }}>{s.value}</p>
                  <p className="text-[10px] text-[#6B7280]">{s.label}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Core Products */}
      <section className="py-10 bg-[#111318]">
        <div className="mx-auto max-w-7xl px-4 lg:px-6">
          <div className="text-center mb-8">
            <h2 className="text-xl font-semibold text-[#F0F1F3]">核心产品</h2>
            <p className="text-xs text-[#9BA3AF] mt-1">从数据集展示到风险对冲工具的三级跃迁</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {coreFeatures.map((f) => (
              <Link key={f.title} to={f.link} className="group block bg-[#08090A] border border-[#2A2E35] rounded-xl p-5 hover:border-[#E5352E]/50 hover:-translate-y-0.5 transition-all duration-300">
                <div className="w-10 h-10 rounded-lg flex items-center justify-center mb-3" style={{ backgroundColor: `${f.color}15` }}>
                  <f.icon className="h-5 w-5" style={{ color: f.color }} />
                </div>
                <h3 className="text-sm font-semibold text-[#F0F1F3] mb-1.5 group-hover:text-[#E5352E] transition-colors">{f.title}</h3>
                <p className="text-xs text-[#9BA3AF] leading-relaxed mb-3">{f.desc}</p>
                <span className="inline-flex items-center gap-1 text-[10px] font-medium" style={{ color: f.color }}>
                  了解详情 <ArrowRight className="h-3 w-3 group-hover:translate-x-0.5 transition-transform" />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Differentiation Table */}
      <section className="py-10 bg-[#08090A]">
        <div className="mx-auto max-w-5xl px-4 lg:px-6">
          <div className="text-center mb-6">
            <h2 className="text-xl font-semibold text-[#F0F1F3]">生态位定位</h2>
            <p className="text-xs text-[#9BA3AF] mt-1">Isaac Sim 用于训练，RoboMoat 用于安全测试</p>
          </div>
          <div className="bg-[#111318] border border-[#2A2E35] rounded-xl overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="bg-[#1A1D23]">
                    <th className="px-4 py-3 text-left text-[10px] font-semibold text-[#6B7280]">平台</th>
                    <th className="px-4 py-3 text-left text-[10px] font-semibold text-[#6B7280]">生态角色</th>
                    <th className="px-4 py-3 text-left text-[10px] font-semibold text-[#6B7280]">核心目标</th>
                    <th className="px-4 py-3 text-left text-[10px] font-semibold text-[#6B7280]">主要 API</th>
                    <th className="px-4 py-3 text-left text-[10px] font-semibold text-[#6B7280]">数据类型</th>
                  </tr>
                </thead>
                <tbody>
                  {differentiation.map((d, i) => (
                    <tr key={i} className={`border-t border-[#2A2E35] ${d.highlight ? "bg-[#E5352E]/5" : ""}`}>
                      <td className="px-4 py-3">
                        <span className={`text-xs font-semibold ${d.highlight ? "text-[#E5352E]" : "text-[#F0F1F3]"}`}>{d.platform}</span>
                      </td>
                      <td className="px-4 py-3 text-[10px] text-[#9BA3AF]">{d.role}</td>
                      <td className="px-4 py-3 text-[10px] text-[#9BA3AF]">{d.goal}</td>
                      <td className="px-4 py-3">
                        <code className={`text-[10px] font-mono px-1.5 py-0.5 rounded ${d.highlight ? "bg-[#E5352E]/10 text-[#F59E0B]" : "bg-[#1A1D23] text-[#6B7280]"}`}>{d.api}</code>
                      </td>
                      <td className="px-4 py-3 text-[10px] text-[#9BA3AF]">{d.data}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </section>

      {/* SDK Features */}
      <section className="py-10 bg-[#111318]">
        <div className="mx-auto max-w-7xl px-4 lg:px-6">
          <div className="flex flex-col lg:flex-row gap-8 items-start">
            <div className="flex-1">
              <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 bg-[#3B82F6]/10 border border-[#3B82F6]/20 rounded-full mb-3">
                <span className="text-[10px] font-medium text-[#3B82F6]">本地化 SDK</span>
              </div>
              <h2 className="text-xl font-semibold text-[#F0F1F3] mb-2">加密测试容器</h2>
              <p className="text-xs text-[#9BA3AF] mb-5 leading-relaxed">
                企业的核心模型权重是命根子，绝不会上传到第三方。RoboMoat SDK 是一个本地化加密的测试容器，
                企业在自己的服务器上运行压力测试脚本，只将脱敏后的失效特征数据回传到开源数据库。
                彻底打消知识产权泄露的顾虑。
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {sdkFeatures.map((f) => (
                  <div key={f.title} className="flex gap-3 bg-[#08090A] border border-[#2A2E35] rounded-lg p-3">
                    <div className="w-8 h-8 rounded-lg bg-[#3B82F6]/10 flex items-center justify-center shrink-0">
                      <f.icon className="h-4 w-4 text-[#3B82F6]" />
                    </div>
                    <div>
                      <h4 className="text-xs font-semibold text-[#F0F1F3]">{f.title}</h4>
                      <p className="text-[10px] text-[#9BA3AF] mt-0.5">{f.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
              <Link to="/sdk" className="inline-flex items-center gap-2 mt-4 text-xs font-medium text-[#3B82F6] hover:text-[#60A5FA] transition-colors">
                查看 SDK 详情 <ArrowRight className="h-3 w-3" />
              </Link>
            </div>
            <div className="w-full lg:w-80 bg-[#08090A] border border-[#2A2E35] rounded-xl p-4 font-mono text-[10px]">
              <div className="flex items-center gap-2 mb-3 pb-2 border-b border-[#2A2E35]">
                <div className="w-2.5 h-2.5 rounded-full bg-[#E5352E]" />
                <div className="w-2.5 h-2.5 rounded-full bg-[#F59E0B]" />
                <div className="w-2.5 h-2.5 rounded-full bg-[#10B981]" />
                <span className="text-[#6B7280] ml-1">sdk_example.py</span>
              </div>
              <pre className="text-[#9BA3AF] leading-relaxed overflow-x-auto">
{`import robomoat_sdk

# 初始化加密测试容器
container = robomoat_sdk.Container(
    license_key="YOUR_LICENSE",
    output_mode="sanitized_only"
)

# 加载你的模型（本地运行）
model = container.load_model(
    path="./your_robot_policy.pt"
)

# 运行失控压力测试
results = container.run_failure_test(
    model=model,
    scenarios="all_edge_cases",
    physics_engine="mujoco"
)

# 获取失效模式分析
failure_modes = results.get_failure_modes()

# 只上传脱敏数据
container.upload_anonymized(
    failure_vectors=failure_modes.vectors,
    critical_points=failure_modes.thresholds
)`}
              </pre>
            </div>
          </div>
        </div>
      </section>

      {/* Data Types */}
      <section className="py-10 bg-[#08090A]">
        <div className="mx-auto max-w-7xl px-4 lg:px-6">
          <div className="text-center mb-6">
            <h2 className="text-xl font-semibold text-[#F0F1F3]">采集什么数据？</h2>
            <p className="text-xs text-[#9BA3AF] mt-1 max-w-lg mx-auto">
              不要通用视觉数据。我们采集的是物理临界值——机器人从可控到失控的"相变点"数据
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3">
            {dataTypes.map((d) => (
              <div key={d.label} className="bg-[#111318] border border-[#2A2E35] rounded-xl p-4 text-center hover:border-[#E5352E]/30 transition-all">
                <div className="w-10 h-10 rounded-lg bg-[#E5352E]/10 flex items-center justify-center mx-auto mb-3">
                  <d.icon className="h-5 w-5 text-[#E5352E]" />
                </div>
                <h4 className="text-xs font-semibold text-[#F0F1F3] mb-1">{d.label}</h4>
                <p className="text-[10px] text-[#9BA3AF] mb-2 leading-relaxed">{d.desc}</p>
                <span className="text-[10px] font-mono text-[#F59E0B] bg-[#1A1D23] px-1.5 py-0.5 rounded">{d.unit}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Edge Cases */}
      <section className="py-10 bg-[#111318]">
        <div className="mx-auto max-w-7xl px-4 lg:px-6">
          <div className="flex flex-col lg:flex-row gap-6 items-start">
            <div className="flex-1">
              <h2 className="text-xl font-semibold text-[#F0F1F3] mb-2">极端边界场景 (Edge Cases)</h2>
              <p className="text-xs text-[#9BA3AF] mb-5 leading-relaxed">
                测试库不追求大而全，聚焦那些在常规测试中难以覆盖、但一旦发生就极其致命的场景。
                你收集的是他们最珍贵的"黑匣子数据"。
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                {edgeCaseCategories.map((cat) => (
                  <div key={cat.title} className="bg-[#08090A] border border-[#2A2E35] rounded-xl p-4">
                    <div className="flex items-center gap-2 mb-3">
                      <div className="w-7 h-7 rounded-lg flex items-center justify-center" style={{ backgroundColor: `${cat.color}15` }}>
                        <cat.icon className="h-3.5 w-3.5" style={{ color: cat.color }} />
                      </div>
                      <h4 className="text-xs font-semibold text-[#F0F1F3]">{cat.title}</h4>
                    </div>
                    <ul className="space-y-1.5">
                      {cat.cases.map((c) => (
                        <li key={c} className="flex items-start gap-1.5 text-[10px] text-[#9BA3AF]">
                          <span className="w-1 h-1 rounded-full mt-1 shrink-0" style={{ backgroundColor: cat.color }} />
                          {c}
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
              <Link to="/edge-cases" className="inline-flex items-center gap-2 mt-4 text-xs font-medium text-[#F59E0B] hover:text-[#FBBF24] transition-colors">
                查看完整测试库 <ArrowRight className="h-3 w-3" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-10 bg-[#08090A]">
        <div className="mx-auto max-w-3xl px-4 lg:px-6 text-center">
          <TrendingDown className="h-8 w-8 text-[#E5352E] mx-auto mb-3" />
          <h2 className="text-xl font-semibold text-[#F0F1F3] mb-2">准备好为你的机器人做安全测试了吗？</h2>
          <p className="text-xs text-[#9BA3AF] mb-6">
            下载 RoboMoat SDK，在本地运行压力测试，识别潜在的失控风险。
          </p>
          <div className="flex flex-wrap justify-center gap-3">
            <Link to="/sdk" className="inline-flex items-center gap-2 px-6 py-2.5 bg-[#E5352E] hover:bg-[#B82A24] text-white text-sm font-semibold rounded-lg transition-all">
              <Download className="h-4 w-4" /> 下载 SDK
            </Link>
            <Link to="/test" className="inline-flex items-center gap-2 px-6 py-2.5 border border-[#2A2E35] hover:border-[#6B7280] text-[#F0F1F3] text-sm font-medium rounded-lg transition-all">
              <FlaskConical className="h-4 w-4" /> 在线测试
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
