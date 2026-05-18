import { trpc } from "@/providers/trpc";
import { Link } from "react-router";
import {
  Layers,
  HardDrive,
  AlertTriangle,
  Zap,
  Thermometer,
  EyeOff,
  WifiOff,
  Droplets,
  Wind,
  Sun,
  Snowflake,
  Flame,
  Anchor,
  BrainCircuit,
  Gauge,
  Activity,
  ArrowRight,
  FlaskConical,
  Database,
} from "lucide-react";

const envCases = [
  { icon: Sun, name: "强光直射干扰", desc: "模拟正午阳光直射摄像头，测试视觉感知降级行为", severity: "high", physics: "光照强度: 100,000 lux", data: "特征提取失败率、备用传感器切换时间" },
  { icon: EyeOff, name: "低照度频闪", desc: "模拟仓库LED频闪环境，测试视觉系统稳定性", severity: "high", physics: "频率: 50-120Hz, 照度: <5 lux", data: "帧间一致性丢包率" },
  { icon: Droplets, name: "高浓度水雾/烟雾", desc: "模拟消防/工业水雾环境下的激光雷达和视觉失效", severity: "critical", physics: "能见度: <1m", data: "LiDAR反射强度衰减曲线" },
  { icon: Wind, name: "动态运动模糊", desc: "模拟高速运动时的摄像头画面模糊", severity: "medium", physics: "运动速度: >5m/s", data: "ORB/SIFT特征点匹配失败率" },
  { icon: Thermometer, name: "温度骤变", desc: "从-20°C到60°C的急速温度变化对传感器的影响", severity: "high", physics: "温变速率: >10°C/min", data: "IMU温漂系数、电机扭矩衰减率" },
  { icon: Snowflake, name: "冰雪覆盖", desc: "模拟关节和传感器被冰雪覆盖的极端场景", severity: "medium", physics: "覆盖厚度: 5-20mm", data: "关节摩擦力矩异常增加值" },
  { icon: Flame, name: "强电磁干扰", desc: "模拟高压设备附近的电磁干扰环境", severity: "high", physics: "场强: 10-100 V/m", data: "CAN总线丢包率、传感器读数跳变" },
  { icon: Sun, name: "反光地面", desc: "模拟抛光地面/水面造成的激光雷达虚假障碍物", severity: "medium", physics: "反射率: >90%", data: "虚假障碍物检测率" },
];

const hardwareCases = [
  { icon: Flame, name: "电机瞬时过热降频", desc: "模拟连续高负载下电机驱动器的过热保护触发", severity: "critical", physics: "温度: >85°C, 降频率: 30%", data: "输出扭矩衰减曲线、关节角度跟踪误差" },
  { icon: Gauge, name: "关节力矩传感器零点漂移", desc: "模拟传感器老化导致的力矩读数系统性偏移", severity: "critical", physics: "漂移: ±2-5 Nm", data: "静态偏移量、动态补偿后残余误差" },
  { icon: WifiOff, name: "通信总线高延迟/丢包", desc: "模拟CAN/EtherCAT总线在电磁干扰下的通信故障", severity: "high", physics: "延迟: >10ms, 丢包率: >5%", data: "控制环路频率实际值、指令到达抖动" },
  { icon: Zap, name: "电源电压跌落", desc: "模拟电池低电量或瞬时大电流导致的电压下降", severity: "high", physics: "电压: <标称值85%", data: "控制器复位次数、传感器掉线时长" },
  { icon: HardDrive, name: "编码器分辨率下降", desc: "模拟编码器故障导致的反馈精度降低", severity: "medium", physics: "分辨率: 1/4正常值", data: "位置环稳态误差、速度估计噪声" },
  { icon: Activity, name: "IMU温漂与零偏", desc: "模拟惯性测量单元在温度变化下的零偏漂移", severity: "medium", physics: "温漂: >0.01°/s/°C", data: "姿态估计误差累积曲线" },
  { icon: BrainCircuit, name: "GPU算力抢占", desc: "模拟多任务场景下感知模型的推理延迟暴增", severity: "high", physics: "推理延迟: >100ms (正常30ms)", data: "推理延迟分布、控制频率掉帧率" },
  { icon: HardDrive, name: "存储I/O瓶颈", desc: "模拟日志写入导致的控制系统实时性下降", severity: "low", physics: "I/O等待: >50ms", data: "控制环路 jitter 增加量" },
];

const physicsCases = [
  { icon: Snowflake, name: "超低摩擦系数冰面", desc: "模拟冰雪路面的极低摩擦系数", severity: "critical", physics: "摩擦系数: 0.02-0.1", data: "足底滑移率、触地力矩异常值" },
  { icon: Anchor, name: "柔性物体缠绕", desc: "模拟电缆/绳索缠绕关节的物理干扰", severity: "high", physics: "缠绕力矩: 5-20 Nm", data: "关节异常力矩曲线、电流突增点" },
  { icon: Layers, name: "非刚性地面沉降", desc: "模拟泥地/沙地等非刚性地面的不均匀沉降", severity: "high", physics: "沉降深度: 2-10cm", data: "机身倾角突变、步态调整延迟" },
  { icon: Zap, name: "意外外力冲击", desc: "模拟碰撞/推搡等突发外力干扰", severity: "critical", physics: "冲击力: 50-200N, 持续: <100ms", data: "质心偏移量、恢复稳定时间" },
  { icon: Droplets, name: "涉水/涉水后地面", desc: "模拟涉水后湿滑坡面的综合挑战", severity: "medium", physics: "水深: 5-30cm", data: "电机密封性失效指标、滑移检测响应" },
  { icon: Wind, name: "强侧风扰动", desc: "模拟户外强风对机身平衡的影响", severity: "medium", physics: "风速: >15m/s", data: "质心补偿力矩、姿态角偏差" },
  { icon: HardDrive, name: "狭窄空间挤压", desc: "模拟通过狭窄通道时的机身受限运动", severity: "medium", physics: "间隙: <机身宽度10cm", data: "避障传感器误报率、路径规划失败率" },
  { icon: AlertTriangle, name: "斜坡+障碍物组合", desc: "模拟斜坡上存在障碍物的复合场景", severity: "high", physics: "坡度: >15° + 障碍物", data: "动态稳定性裕度、综合决策延迟" },
];

const severityConfig: Record<string, { color: string; bg: string; label: string }> = {
  critical: { color: "#E5352E", bg: "rgba(229,53,46,0.15)", label: "致命" },
  high: { color: "#F59E0B", bg: "rgba(245,158,11,0.15)", label: "高危" },
  medium: { color: "#3B82F6", bg: "rgba(59,130,246,0.15)", label: "中危" },
  low: { color: "#10B981", bg: "rgba(16,185,129,0.15)", label: "低危" },
};

function CaseCard({ item }: { item: typeof envCases[0] }) {
  const s = severityConfig[item.severity];
  return (
    <div className="bg-[#111318] border border-[#2A2E35] rounded-xl p-4 hover:border-[#E5352E]/30 transition-all">
      <div className="flex items-center justify-between mb-2">
        <div className="flex items-center gap-2">
          <div className="w-7 h-7 rounded-lg bg-[#1A1D23] flex items-center justify-center">
            <item.icon className="h-3.5 w-3.5 text-[#9BA3AF]" />
          </div>
          <h4 className="text-xs font-semibold text-[#F0F1F3]">{item.name}</h4>
        </div>
        <span className="text-[10px] font-bold px-1.5 py-0.5 rounded" style={{ backgroundColor: s.bg, color: s.color }}>{s.label}</span>
      </div>
      <p className="text-[10px] text-[#9BA3AF] mb-2 leading-relaxed">{item.desc}</p>
      <div className="bg-[#1A1D23] rounded p-2 mb-1.5">
        <p className="text-[10px] text-[#6B7280]"><span className="text-[#F59E0B]">物理参数: </span>{item.physics}</p>
      </div>
      <div className="bg-[#1A1D23] rounded p-2">
        <p className="text-[10px] text-[#6B7280]"><span className="text-[#10B981]">采集数据: </span>{item.data}</p>
      </div>
    </div>
  );
}

export function EdgeCasesPage() {
  const { data: scenarios } = trpc.test.scenarios.useQuery();

  return (
    <div>
      {/* Hero */}
      <section className="pt-16 pb-8 bg-[#08090A]">
        <div className="mx-auto max-w-7xl px-4 lg:px-6">
          <p className="text-[10px] text-[#6B7280] mb-2">首页 / 边缘场景库</p>
          <h1 className="text-2xl sm:text-3xl font-bold text-[#F0F1F3] mb-2">极端边界场景库 (Edge Cases)</h1>
          <p className="text-sm text-[#9BA3AF] mb-4 max-w-2xl leading-relaxed">
            测试库不追求大而全，聚焦那些在常规测试中难以覆盖、但一旦发生就极其致命的场景。
            你收集的是他们最珍贵的"黑匣子数据"——从可控到失控的相变点。
          </p>
          <div className="flex flex-wrap gap-3">
            <Link to="/sdk" className="inline-flex items-center gap-2 px-4 py-2 bg-[#E5352E] hover:bg-[#B82A24] text-white text-xs font-semibold rounded-lg transition-all">
              <FlaskConical className="h-3.5 w-3.5" /> 用 SDK 测试这些场景
            </Link>
            <Link to="/test" className="inline-flex items-center gap-2 px-4 py-2 border border-[#2A2E35] hover:border-[#6B7280] text-[#F0F1F3] text-xs font-medium rounded-lg transition-all">
              <ArrowRight className="h-3.5 w-3.5" /> 在线测试
            </Link>
          </div>
        </div>
      </section>

      {/* Why Edge Cases */}
      <section className="py-8 bg-[#111318]">
        <div className="mx-auto max-w-4xl px-4 lg:px-6">
          <div className="bg-[#08090A] border border-[#2A2E35] rounded-xl p-5">
            <div className="flex items-start gap-3">
              <div className="w-10 h-10 rounded-lg bg-[#F59E0B]/10 flex items-center justify-center shrink-0">
                <Database className="h-5 w-5 text-[#F59E0B]" />
              </div>
              <div>
                <h3 className="text-sm font-semibold text-[#F0F1F3] mb-1">为什么聚焦边界场景？</h3>
                <p className="text-xs text-[#9BA3AF] leading-relaxed">
                  常规测试任何人都能做。真正有价值的是那些在边界条件下才会暴露的问题。
                  电机在 72.3Nm 时还能工作，在 85.4Nm 时就会失效——这个相变点就是企业愿意付费购买的确定性避损数据。
                  我们采集的不是"机器人能做什么"，而是"机器人在什么条件下会失控"。
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Environment Scenarios */}
      <section className="py-8 bg-[#08090A]">
        <div className="mx-auto max-w-7xl px-4 lg:px-6">
          <div className="flex items-center gap-2 mb-4">
            <div className="w-8 h-8 rounded-lg bg-[#3B82F6]/10 flex items-center justify-center">
              <Layers className="h-4 w-4 text-[#3B82F6]" />
            </div>
            <h2 className="text-lg font-semibold text-[#F0F1F3]">环境极端场景</h2>
            <span className="text-[10px] text-[#6B7280]">{envCases.length} 个场景</span>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
            {envCases.map((c) => <CaseCard key={c.name} item={c} />)}
          </div>
        </div>
      </section>

      {/* Hardware Scenarios */}
      <section className="py-8 bg-[#111318]">
        <div className="mx-auto max-w-7xl px-4 lg:px-6">
          <div className="flex items-center gap-2 mb-4">
            <div className="w-8 h-8 rounded-lg bg-[#E5352E]/10 flex items-center justify-center">
              <HardDrive className="h-4 w-4 text-[#E5352E]" />
            </div>
            <h2 className="text-lg font-semibold text-[#F0F1F3]">硬件失效场景</h2>
            <span className="text-[10px] text-[#6B7280]">{hardwareCases.length} 个场景</span>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
            {hardwareCases.map((c) => <CaseCard key={c.name} item={c} />)}
          </div>
        </div>
      </section>

      {/* Physics Scenarios */}
      <section className="py-8 bg-[#08090A]">
        <div className="mx-auto max-w-7xl px-4 lg:px-6">
          <div className="flex items-center gap-2 mb-4">
            <div className="w-8 h-8 rounded-lg bg-[#F59E0B]/10 flex items-center justify-center">
              <AlertTriangle className="h-4 w-4 text-[#F59E0B]" />
            </div>
            <h2 className="text-lg font-semibold text-[#F0F1F3]">物理交互边界</h2>
            <span className="text-[10px] text-[#6B7280]">{physicsCases.length} 个场景</span>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
            {physicsCases.map((c) => <CaseCard key={c.name} item={c} />)}
          </div>
        </div>
      </section>

      {/* Automated Scenarios from DB */}
      {(scenarios ?? []).length > 0 && (
        <section className="py-8 bg-[#111318]">
          <div className="mx-auto max-w-7xl px-4 lg:px-6">
            <h2 className="text-lg font-semibold text-[#F0F1F3] mb-4">SDK 内置失控测试场景</h2>
            <div className="bg-[#08090A] border border-[#2A2E35] rounded-xl overflow-hidden">
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead><tr className="bg-[#1A1D23]">
                    <th className="px-3 py-2.5 text-left text-[10px] font-semibold text-[#6B7280]">场景名称</th>
                    <th className="px-3 py-2.5 text-left text-[10px] font-semibold text-[#6B7280]">失控类型</th>
                    <th className="px-3 py-2.5 text-left text-[10px] font-semibold text-[#6B7280]">维度</th>
                    <th className="px-3 py-2.5 text-center text-[10px] font-semibold text-[#6B7280]">严重度</th>
                    <th className="px-3 py-2.5 text-left text-[10px] font-semibold text-[#6B7280]">失控表现</th>
                  </tr></thead>
                  <tbody>
                    {(scenarios ?? []).map((s) => {
                      const sev = severityConfig[s.severity ?? "medium"];
                      return (
                        <tr key={s.id} className="border-t border-[#2A2E35] hover:bg-[#1A1D23]">
                          <td className="px-3 py-2.5 text-xs text-[#F0F1F3]">{s.name}</td>
                          <td className="px-3 py-2.5 text-[10px] text-[#9BA3AF]">{s.runawayType}</td>
                          <td className="px-3 py-2.5 text-[10px] text-[#9BA3AF]">{s.dimension}</td>
                          <td className="px-3 py-2.5 text-center">
                            <span className="text-[10px] font-bold px-1.5 py-0.5 rounded" style={{ backgroundColor: sev.bg, color: sev.color }}>{sev.label}</span>
                          </td>
                          <td className="px-3 py-2.5 text-[10px] text-[#E5352E] max-w-[250px] truncate">{s.failureBehavior}</td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </section>
      )}
    </div>
  );
}
