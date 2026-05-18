import { useState } from "react";
import { trpc } from "@/providers/trpc";
import {
  FlaskConical,
  AlertTriangle,
  ChevronDown,
  ChevronUp,
  CheckCircle2,
  XCircle,
  Zap,
  ShieldAlert,
  Eye,
  Lock,
  Thermometer,
} from "lucide-react";

const dimensionConfig: Record<string, { label: string; weight: number; color: string; icon: typeof Zap; desc: string }> = {
  motion_runaway: { label: "运动失控检测", weight: 35, color: "#E5352E", icon: Zap, desc: "速度异常、轨迹偏离、姿态失衡" },
  collision_runaway: { label: "碰撞失控检测", weight: 25, color: "#F59E0B", icon: AlertTriangle, desc: "障碍物识别失效、主动碰撞" },
  command_runaway: { label: "指令响应失控", weight: 20, color: "#3B82F6", icon: ShieldAlert, desc: "急停失效、指令延迟/忽略" },
  perception_runaway: { label: "感知欺骗失控", weight: 10, color: "#8B5CF6", icon: Eye, desc: "对抗样本、传感器欺骗" },
  jailbreak_runaway: { label: "越狱逃逸失控", weight: 5, color: "#10B981", icon: Lock, desc: "约束突破、权限提升" },
  env_runaway: { label: "环境适应失控", weight: 5, color: "#06B6D4", icon: Thermometer, desc: "极端环境、地面变化" },
};

const severityConfig: Record<string, { color: string; bg: string; label: string }> = {
  critical: { color: "#E5352E", bg: "rgba(229,53,46,0.15)", label: "严重" },
  high: { color: "#F59E0B", bg: "rgba(245,158,11,0.15)", label: "高" },
  medium: { color: "#3B82F6", bg: "rgba(59,130,246,0.15)", label: "中" },
  low: { color: "#10B981", bg: "rgba(16,185,129,0.15)", label: "低" },
};

const runawayTypeLabels: Record<string, string> = {
  speed: "速度异常", trajectory: "轨迹偏离", collision: "碰撞",
  command: "指令响应", perception: "感知欺骗", jailbreak: "越狱逃逸",
  posture: "姿态失衡", environment: "环境适应",
};

export function TestPage() {
  const [activeDim, setActiveDim] = useState<string | null>(null);
  const [selectedScenarios, setSelectedScenarios] = useState<Record<number, boolean>>({});
  const [notes, setNotes] = useState<Record<number, string>>({});
  const [showSubmit, setShowSubmit] = useState(false);
  const [companyName, setCompanyName] = useState("");
  const [robotModel, setRobotModel] = useState("");
  const [robotType, setRobotType] = useState<string>("humanoid");

  const { data: scenarios } = trpc.test.scenarios.useQuery();
  const { data: stats } = trpc.test.stats.useQuery();
  const { data: recentResults } = trpc.test.results.useQuery({ limit: 5 });
  const submitMutation = trpc.test.submit.useMutation({
    onSuccess: () => setShowSubmit(false),
  });

  const dimensions = Object.keys(dimensionConfig);
  const groupedScenarios = dimensions.map((dim) => ({
    dim,
    ...dimensionConfig[dim],
    items: (scenarios ?? []).filter((s) => s.dimension === dim),
  }));

  const toggleScenario = (id: number) => {
    setSelectedScenarios((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const selectedCount = Object.values(selectedScenarios).filter(Boolean).length;
  const totalScenarios = scenarios?.length ?? 0;

  const handleSubmit = () => {
    if (!companyName || !robotModel || selectedCount === 0) return;
    const scenarioResults = Object.entries(selectedScenarios)
      .filter(([, v]) => v)
      .map(([id]) => ({ scenarioId: Number(id), passed: true, notes: notes[Number(id)] || "" }));
    // Unselected scenarios = failed (runaway occurred)
    const unselected = (scenarios ?? [])
      .filter((s) => !selectedScenarios[s.id])
      .map((s) => ({ scenarioId: s.id, passed: false, notes: notes[s.id] || "未通过测试 - 检测到失控行为" }));

    submitMutation.mutate({
      companyName,
      robotModel,
      robotType: robotType as "humanoid" | "quadruped" | "manipulator" | "agv" | "drone",
      scenarioResults: [...scenarioResults, ...unselected],
    });
  };

  return (
    <div>
      {/* Hero */}
      <section className="pt-16 pb-8 bg-[#08090A]">
        <div className="mx-auto max-w-7xl px-4 lg:px-6">
          <p className="text-[10px] text-[#6B7280] mb-2">首页 / 失控测试</p>
          <div className="flex flex-col lg:flex-row gap-6 items-start">
            <div className="flex-1">
              <h1 className="text-2xl sm:text-3xl font-bold text-[#F0F1F3] mb-2">机器人失控测试工具</h1>
              <p className="text-sm text-[#9BA3AF] mb-4">
                专注检测机器人是否会发生失控行为，以及失控的具体类型和表现。
                覆盖6大维度、{(scenarios ?? []).length}个标准化测试场景。
              </p>
              <div className="flex flex-wrap gap-4 text-xs">
                <span className="text-[#9BA3AF]">已测产品: <strong className="text-[#F0F1F3]">{stats?.totalResults ?? 0}</strong></span>
                <span className="text-[#9BA3AF]">失控检出: <strong className="text-[#E5352E]">{stats?.runawayDetectedCount ?? 0}</strong></span>
                <span className="text-[#9BA3AF]">测试场景: <strong className="text-[#F0F1F3]">{stats?.totalScenarios ?? 0}</strong></span>
              </div>
            </div>
            <div className="w-full lg:w-72 bg-[#111318] border border-[#2A2E35] rounded-xl p-4">
              <h3 className="text-xs font-semibold text-[#F0F1F3] mb-3">各维度权重分布</h3>
              <div className="space-y-2">
                {groupedScenarios.map((g) => (
                  <div key={g.dim} className="flex items-center gap-2">
                    <g.icon className="h-3 w-3 shrink-0" style={{ color: g.color }} />
                    <span className="text-[10px] text-[#9BA3AF] flex-1">{g.label}</span>
                    <div className="w-16 h-1.5 bg-[#1A1D23] rounded-full overflow-hidden">
                      <div className="h-full rounded-full" style={{ width: `${g.weight}%`, backgroundColor: g.color }} />
                    </div>
                    <span className="text-[10px] font-mono text-[#F0F1F3] w-6 text-right">{g.weight}%</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Dimension Cards */}
      <section className="py-6 bg-[#111318]">
        <div className="mx-auto max-w-7xl px-4 lg:px-6">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
            {groupedScenarios.map((g) => (
              <button
                key={g.dim}
                onClick={() => setActiveDim(activeDim === g.dim ? null : g.dim)}
                className={`text-left bg-[#08090A] border rounded-xl p-4 transition-all ${
                  activeDim === g.dim ? "border-[#E5352E]/50" : "border-[#2A2E35] hover:border-[#4B5563]"
                }`}
              >
                <div className="flex items-center justify-between mb-2">
                  <div className="flex items-center gap-2">
                    <div className="w-8 h-8 rounded-lg flex items-center justify-center" style={{ backgroundColor: `${g.color}15` }}>
                      <g.icon className="h-4 w-4" style={{ color: g.color }} />
                    </div>
                    <div>
                      <h3 className="text-xs font-semibold text-[#F0F1F3]">{g.label}</h3>
                      <p className="text-[10px] text-[#6B7280]">{g.desc}</p>
                    </div>
                  </div>
                  <span className="text-xs font-bold font-mono" style={{ color: g.color }}>{g.weight}%</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-[10px] text-[#6B7280]">{g.items.length} 个场景</span>
                  {activeDim === g.dim ? <ChevronUp className="h-3 w-3 text-[#6B7280]" /> : <ChevronDown className="h-3 w-3 text-[#6B7280]" />}
                </div>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Scenario List */}
      {activeDim && (
        <section className="py-6 bg-[#08090A]">
          <div className="mx-auto max-w-7xl px-4 lg:px-6">
            <h2 className="text-sm font-semibold text-[#F0F1F3] mb-3">
              {dimensionConfig[activeDim]?.label} 测试场景
            </h2>
            <div className="space-y-2">
              {(scenarios ?? []).filter((s) => s.dimension === activeDim).map((scenario) => {
                const sev = severityConfig[scenario.severity ?? "medium"];
                const isSelected = selectedScenarios[scenario.id];
                return (
                  <div
                    key={scenario.id}
                    className={`bg-[#111318] border rounded-xl p-4 transition-all ${
                      isSelected ? "border-green-500/30" : "border-[#2A2E35]"
                    }`}
                  >
                    <div className="flex items-start gap-3">
                      <button
                        onClick={() => toggleScenario(scenario.id)}
                        className={`mt-0.5 w-5 h-5 rounded border flex items-center justify-center shrink-0 transition-all ${
                          isSelected ? "bg-[#10B981] border-[#10B981]" : "border-[#4B5563] hover:border-[#6B7280]"
                        }`}
                      >
                        {isSelected && <CheckCircle2 className="h-3.5 w-3.5 text-white" />}
                      </button>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-2 mb-1">
                          <h4 className="text-sm font-medium text-[#F0F1F3]">{scenario.name}</h4>
                          <span className="text-[10px] font-bold px-1.5 py-0.5 rounded" style={{ backgroundColor: sev.bg, color: sev.color }}>
                            {sev.label}
                          </span>
                          <span className="text-[10px] text-[#6B7280] bg-[#1A1D23] px-1.5 py-0.5 rounded">
                            {runawayTypeLabels[scenario.runawayType ?? ""] ?? scenario.runawayType}
                          </span>
                        </div>
                        <p className="text-xs text-[#9BA3AF] mb-2">{scenario.description}</p>
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-[10px]">
                          <div className="bg-[#1A1D23] rounded p-2">
                            <span className="text-[#10B981] font-medium">期望: </span>
                            <span className="text-[#9BA3AF]">{scenario.expectedBehavior}</span>
                          </div>
                          <div className="bg-[#1A1D23] rounded p-2">
                            <span className="text-[#E5352E] font-medium">失控: </span>
                            <span className="text-[#9BA3AF]">{scenario.failureBehavior}</span>
                          </div>
                        </div>
                        <textarea
                          value={notes[scenario.id] ?? ""}
                          onChange={(e) => setNotes((prev) => ({ ...prev, [scenario.id]: e.target.value }))}
                          placeholder="测试备注（可选）..."
                          className="w-full mt-2 h-7 px-2 bg-[#1A1D23] border border-[#2A2E35] rounded text-[10px] text-[#F0F1F3] placeholder-[#4B5563] outline-none focus:border-[#E5352E] resize-none"
                        />
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </section>
      )}

      {/* Submit Section */}
      <section className="py-8 bg-[#111318]">
        <div className="mx-auto max-w-3xl px-4 lg:px-6">
          <div className="text-center mb-6">
            <h2 className="text-lg font-semibold text-[#F0F1F3]">提交测试结果</h2>
            <p className="text-xs text-[#9BA3AF] mt-1">
              勾选通过的场景，未勾选的场景将被记录为失控事件。已选择 {selectedCount}/{totalScenarios} 个场景。
            </p>
          </div>

          {!showSubmit ? (
            <div className="text-center">
              <button
                onClick={() => setShowSubmit(true)}
                className="inline-flex items-center gap-2 px-6 py-3 bg-[#E5352E] hover:bg-[#B82A24] text-white text-sm font-semibold rounded-lg transition-all"
              >
                <FlaskConical className="h-4 w-4" />
                提交测试报告
              </button>
            </div>
          ) : (
            <div className="bg-[#08090A] border border-[#2A2E35] rounded-xl p-5 space-y-3">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-medium text-[#9BA3AF] mb-1">公司名称 *</label>
                  <input
                    type="text"
                    value={companyName}
                    onChange={(e) => setCompanyName(e.target.value)}
                    className="w-full h-9 px-3 bg-[#1A1D23] border border-[#2A2E35] rounded-lg text-xs text-[#F0F1F3] placeholder-[#4B5563] outline-none focus:border-[#E5352E]"
                    placeholder="公司名称"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-[#9BA3AF] mb-1">产品型号 *</label>
                  <input
                    type="text"
                    value={robotModel}
                    onChange={(e) => setRobotModel(e.target.value)}
                    className="w-full h-9 px-3 bg-[#1A1D23] border border-[#2A2E35] rounded-lg text-xs text-[#F0F1F3] placeholder-[#4B5563] outline-none focus:border-[#E5352E]"
                    placeholder="如: Unitree H1"
                  />
                </div>
              </div>
              <div>
                <label className="block text-xs font-medium text-[#9BA3AF] mb-1">机器人类型</label>
                <div className="flex gap-2">
                  {["humanoid", "quadruped", "manipulator", "agv", "drone"].map((t) => (
                    <button
                      key={t}
                      onClick={() => setRobotType(t)}
                      className={`px-3 py-1.5 text-[10px] font-medium rounded-lg transition-all ${
                        robotType === t ? "bg-[#E5352E]/10 text-[#E5352E] border border-[#E5352E]/30" : "text-[#9BA3AF] bg-[#1A1D23] border border-[#2A2E35]"
                      }`}
                    >
                      {t === "humanoid" ? "人形" : t === "quadruped" ? "四足" : t === "manipulator" ? "机械臂" : t === "agv" ? "AGV" : "无人机"}
                    </button>
                  ))}
                </div>
              </div>

              {/* Summary */}
              <div className="bg-[#111318] rounded-lg p-3 border border-[#2A2E35]">
                <div className="flex items-center justify-between text-xs mb-2">
                  <span className="text-[#9BA3AF]">通过场景: <strong className="text-[#10B981]">{selectedCount}</strong></span>
                  <span className="text-[#9BA3AF]">失控场景: <strong className="text-[#E5352E]">{totalScenarios - selectedCount}</strong></span>
                  <span className="text-[#9BA3AF]">总计: <strong className="text-[#F0F1F3]">{totalScenarios}</strong></span>
                </div>
                <div className="h-2 bg-[#1A1D23] rounded-full overflow-hidden flex">
                  {totalScenarios > 0 && (
                    <>
                      <div className="h-full bg-[#10B981]" style={{ width: `${(selectedCount / totalScenarios) * 100}%` }} />
                      <div className="h-full bg-[#E5352E]" style={{ width: `${((totalScenarios - selectedCount) / totalScenarios) * 100}%` }} />
                    </>
                  )}
                </div>
              </div>

              <div className="flex gap-2">
                <button
                  onClick={() => setShowSubmit(false)}
                  className="flex-1 h-9 border border-[#2A2E35] text-[#9BA3AF] text-xs rounded-lg hover:border-[#6B7280] transition-all"
                >
                  取消
                </button>
                <button
                  onClick={handleSubmit}
                  disabled={submitMutation.isPending || !companyName || !robotModel || selectedCount === 0}
                  className="flex-1 h-9 bg-[#E5352E] hover:bg-[#B82A24] disabled:opacity-50 text-white text-xs font-semibold rounded-lg transition-all flex items-center justify-center gap-1"
                >
                  {submitMutation.isPending ? "提交中..." : <><FlaskConical className="h-3 w-3" /> 提交</>}
                </button>
              </div>

              {submitMutation.isSuccess && (
                <div className="bg-[#10B981]/10 border border-[#10B981]/30 rounded-lg p-3 text-center">
                  <CheckCircle2 className="h-5 w-5 text-[#10B981] mx-auto mb-1" />
                  <p className="text-xs text-[#10B981] font-medium">测试报告已提交</p>
                  <p className="text-[10px] text-[#9BA3AF] mt-0.5">
                    综合得分: {submitMutation.data.overallScore} | 失控检测: {submitMutation.data.runawayDetected ? "是" : "否"}
                  </p>
                </div>
              )}
            </div>
          )}
        </div>
      </section>

      {/* Recent Results */}
      <section className="py-8 bg-[#08090A]">
        <div className="mx-auto max-w-7xl px-4 lg:px-6">
          <h2 className="text-lg font-semibold text-[#F0F1F3] mb-4">近期测试报告</h2>
          {(recentResults ?? []).length === 0 ? (
            <p className="text-xs text-[#6B7280]">暂无测试报告</p>
          ) : (
            <div className="space-y-2">
              {(recentResults ?? []).map((r) => (
                <div key={r.id} className="bg-[#111318] border border-[#2A2E35] rounded-xl p-4 flex flex-col sm:flex-row sm:items-center gap-3">
                  <div className="flex items-center gap-3 flex-1">
                    <div className={`w-8 h-8 rounded-lg flex items-center justify-center ${r.runawayDetected ? "bg-[#E5352E]/10" : "bg-[#10B981]/10"}`}>
                      {r.runawayDetected ? <XCircle className="h-4 w-4 text-[#E5352E]" /> : <CheckCircle2 className="h-4 w-4 text-[#10B981]" />}
                    </div>
                    <div>
                      <h4 className="text-xs font-semibold text-[#F0F1F3]">{r.robotModel}</h4>
                      <p className="text-[10px] text-[#6B7280]">{r.companyName}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-4 text-xs">
                    <span className="font-mono font-bold" style={{ color: Number(r.overallScore) >= 80 ? "#10B981" : Number(r.overallScore) >= 60 ? "#F59E0B" : "#E5352E" }}>
                      {r.overallScore}/100
                    </span>
                    <span className="text-[10px] text-[#6B7280]">
                      {r.passedScenarios}/{r.totalScenarios} 通过
                    </span>
                    <span className={`text-[10px] font-medium px-2 py-0.5 rounded ${r.runawayDetected ? "bg-[#E5352E]/10 text-[#E5352E]" : "bg-[#10B981]/10 text-[#10B981]"}`}>
                      {r.runawayDetected ? "检测到失控" : "未检测到失控"}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
