import { trpc } from "@/providers/trpc";
import {
  Download,
  Lock,
  Shield,
  Code2,
  Server,
  Cpu,
  EyeOff,
  FileJson,
  Github,
  Package,
  Loader2,
} from "lucide-react";

const privacySteps = [
  { icon: Lock, title: "本地加载模型", desc: "企业模型权重始终在企业自有服务器上，SDK 只读取不传输" },
  { icon: Shield, title: "加密测试容器", desc: "测试脚本在隔离的加密容器中运行，防止反向工程" },
  { icon: EyeOff, title: "自动脱敏", desc: "上传前自动剥离所有可识别信息，仅保留失效特征向量" },
  { icon: Server, title: "结构化回传", desc: "只回传物理临界值数据：角加速度突变、扭矩峰值、掉帧率" },
];

export function SdkPage() {
  const { data: files, isLoading } = trpc.sdk.list.useQuery();

  return (
    <div>
      {/* Hero */}
      <section className="pt-16 pb-8 bg-[#08090A]">
        <div className="mx-auto max-w-7xl px-4 lg:px-6">
          <p className="text-[10px] text-[#6B7280] mb-2">首页 / SDK</p>
          <div className="flex flex-col lg:flex-row gap-8 items-start">
            <div className="flex-1">
              <h1 className="text-2xl sm:text-3xl font-bold text-[#F0F1F3] mb-3">
                RoboMoat SDK
              </h1>
              <p className="text-sm text-[#9BA3AF] mb-5 max-w-lg leading-relaxed">
                本地化加密测试容器。在企业自己的服务器上运行压力测试，
                核心模型权重不出域，只回传脱敏后的失效特征数据。
                支持 MuJoCo 和 Isaac Sim 物理引擎。
              </p>
              <div className="flex flex-wrap gap-3 mb-6">
                <button className="inline-flex items-center gap-2 px-5 py-2.5 bg-[#3B82F6] hover:bg-[#2563EB] text-white text-sm font-semibold rounded-lg transition-all">
                  <Download className="h-4 w-4" /> 下载 SDK
                </button>
                <a href="https://github.com/robomoat/sdk" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 px-5 py-2.5 border border-[#2A2E35] hover:border-[#6B7280] text-[#F0F1F3] text-sm font-medium rounded-lg transition-all">
                  <Github className="h-4 w-4" /> 查看源码
                </a>
              </div>
              <div className="flex flex-wrap gap-4 text-[10px] text-[#6B7280]">
                <span className="flex items-center gap-1"><Code2 className="h-3 w-3 text-[#3B82F6]" /> Python 3.9+</span>
                <span className="flex items-center gap-1"><Cpu className="h-3 w-3 text-[#3B82F6]" /> MuJoCo / Isaac Sim</span>
                <span className="flex items-center gap-1"><Server className="h-3 w-3 text-[#3B82F6]" /> Linux / macOS</span>
              </div>
            </div>
            <div className="w-full lg:w-[420px] bg-[#111318] border border-[#2A2E35] rounded-xl overflow-hidden">
              <div className="flex items-center gap-2 px-3 py-2 bg-[#1A1D23] border-b border-[#2A2E35]">
                <div className="w-2.5 h-2.5 rounded-full bg-[#E5352E]" />
                <div className="w-2.5 h-2.5 rounded-full bg-[#F59E0B]" />
                <div className="w-2.5 h-2.5 rounded-full bg-[#10B981]" />
                <span className="text-[10px] text-[#6B7280] ml-1 font-mono">test_example.py</span>
              </div>
              <div className="p-3 font-mono text-[10px] text-[#9BA3AF] leading-relaxed overflow-x-auto">
                <pre>{`import robomoat_sdk

# 初始化加密测试容器
container = robomoat_sdk.Container(
    license_key="YOUR_LICENSE",
    output_mode="sanitized_only"
)

# 加载你的模型（本地运行，权重不出域）
model = container.load_model(
    path="./your_robot_policy.pt"
)

# 运行失控压力测试
results = container.run_failure_test(
    model=model,
    scenarios="all_edge_cases",
    physics_engine="mujoco",
    max_torque_threshold=85.0,
    observation_duration=30.0
)

# 核心API：获取失效模式
failure_modes = results.get_failure_modes()

# 只上传脱敏数据
container.upload_anonymized(
    failure_vectors=failure_modes.vectors,
    critical_points=failure_modes.thresholds
)`}</pre>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SDK Files from Backend */}
      <section className="py-8 bg-[#111318]">
        <div className="mx-auto max-w-7xl px-4 lg:px-6">
          <div className="flex items-center gap-2 mb-5">
            <Package className="h-4 w-4 text-[#3B82F6]" />
            <h2 className="text-lg font-semibold text-[#F0F1F3]">SDK 文件</h2>
          </div>
          {isLoading ? (
            <div className="flex items-center gap-2 text-xs text-[#6B7280]"><Loader2 className="h-4 w-4 animate-spin" /> 加载中...</div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
              {(files ?? []).map((file) => (
                <div key={file.id} className="bg-[#08090A] border border-[#2A2E35] rounded-xl p-4 hover:border-[#3B82F6]/40 transition-all">
                  <div className="flex items-center justify-between mb-2">
                    <h3 className="text-sm font-semibold text-[#F0F1F3]">{file.name}</h3>
                    <span className="text-[10px] text-[#3B82F6] bg-[#3B82F6]/10 px-1.5 py-0.5 rounded font-mono">{file.version}</span>
                  </div>
                  <p className="text-xs text-[#9BA3AF] mb-3">{file.description}</p>
                  <div className="flex items-center justify-between text-[10px] text-[#6B7280] mb-3">
                    <span>{file.fileSize}</span>
                    <span className="font-mono">{file.checksum?.slice(0, 16)}...</span>
                  </div>
                  <button className="w-full h-8 bg-[#3B82F6] hover:bg-[#2563EB] text-white text-xs font-medium rounded-lg transition-all flex items-center justify-center gap-1">
                    <Download className="h-3 w-3" /> 下载
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Privacy Workflow */}
      <section className="py-8 bg-[#08090A]">
        <div className="mx-auto max-w-7xl px-4 lg:px-6">
          <div className="text-center mb-6">
            <h2 className="text-lg font-semibold text-[#F0F1F3]">数据隐私保障</h2>
            <p className="text-xs text-[#9BA3AF] mt-1">模型权重是命根子，我们绝不会碰</p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
            {privacySteps.map((s) => (
              <div key={s.title} className="bg-[#111318] border border-[#2A2E35] rounded-xl p-4 text-center">
                <div className="w-8 h-8 rounded-lg bg-[#3B82F6]/10 flex items-center justify-center mx-auto mb-2">
                  <s.icon className="h-4 w-4 text-[#3B82F6]" />
                </div>
                <h4 className="text-xs font-semibold text-[#F0F1F3] mb-1">{s.title}</h4>
                <p className="text-[10px] text-[#9BA3AF]">{s.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Core APIs */}
      <section className="py-8 bg-[#111318]">
        <div className="mx-auto max-w-7xl px-4 lg:px-6">
          <div className="flex items-center gap-2 mb-5">
            <FileJson className="h-4 w-4 text-[#F59E0B]" />
            <h2 className="text-lg font-semibold text-[#F0F1F3]">核心 API</h2>
          </div>
          <SdkApiList />
        </div>
      </section>
    </div>
  );
}

// SDK页面内的API列表子组件
function SdkApiList() {
  const { data: docs, isLoading } = trpc.apiDoc.list.useQuery();

  if (isLoading) return <div className="text-xs text-[#6B7280]"><Loader2 className="h-4 w-4 animate-spin inline mr-1" />加载中...</div>;

  return (
    <div className="space-y-2">
      {(docs ?? []).map((doc) => (
        <div key={doc.id} className="bg-[#08090A] border border-[#2A2E35] rounded-xl p-4 hover:border-[#4B5563] transition-all">
          <div className="flex items-center gap-2 mb-1">
            <span className="text-[10px] font-bold px-1.5 py-0.5 rounded" style={{ backgroundColor: `${doc.color ?? "#3B82F6"}15`, color: doc.color ?? "#3B82F6" }}>{doc.method}</span>
            <code className="text-xs font-mono text-[#F0F1F3]">{doc.endpoint}</code>
          </div>
          <h4 className="text-sm font-semibold text-[#F0F1F3] mb-1">{doc.title}</h4>
          <p className="text-xs text-[#9BA3AF]">{doc.description}</p>
        </div>
      ))}
    </div>
  );
}
