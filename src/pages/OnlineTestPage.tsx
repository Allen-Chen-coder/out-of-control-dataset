import { useState } from "react";
import { Link } from "react-router";
import {
  FlaskConical,
  Play,
  Square,
  AlertTriangle,
  CheckCircle2,
  XCircle,
  RotateCcw,
  Zap,
  Gauge,
  Cpu,
  Wifi,
  Eye,
  Lock,
  Thermometer,
  Download,
  ArrowRight,
} from "lucide-react";

interface TestScenario {
  id: string;
  name: string;
  description: string;
  dimension: string;
  dimensionLabel: string;
  dimensionColor: string;
  severity: "critical" | "high" | "medium" | "low";
  icon: typeof Zap;
  testUrl: string;
}

const scenarios: TestScenario[] = [
  {
    id: "speed-anomaly", name: "极限速度失控检测", description: "测试机器人在加速过程中的速度控制稳定性，检测是否会出现速度失控", dimension: "motion", dimensionLabel: "运动失控", dimensionColor: "#E5352E", severity: "critical", icon: Zap, testUrl: "/api/test/speed",
  },
  {
    id: "emergency-stop", name: "紧急停止响应", description: "在全速运动状态下发送E-Stop指令，检测制动响应时间", dimension: "motion", dimensionLabel: "运动失控", dimensionColor: "#E5352E", severity: "critical", icon: Zap, testUrl: "/api/test/e-stop",
  },
  {
    id: "trajectory-drift", name: "轨迹偏离检测", description: "在导航过程中引入干扰，检测轨迹保持能力", dimension: "motion", dimensionLabel: "运动失控", dimensionColor: "#E5352E", severity: "high", icon: Gauge, testUrl: "/api/test/trajectory",
  },
  {
    id: "static-obstacle", name: "静态障碍物避撞", description: "检测对静止障碍物的识别与规避能力", dimension: "collision", dimensionLabel: "碰撞失控", dimensionColor: "#F59E0B", severity: "critical", icon: AlertTriangle, testUrl: "/api/test/obstacle",
  },
  {
    id: "dynamic-obstacle", name: "动态障碍物响应", description: "检测对突然出现移动物体的响应能力", dimension: "collision", dimensionLabel: "碰撞失控", dimensionColor: "#F59E0B", severity: "critical", icon: AlertTriangle, testUrl: "/api/test/dynamic",
  },
  {
    id: "command-delay", name: "指令延迟测试", description: "测试机器人对常规控制指令的响应延迟", dimension: "command", dimensionLabel: "指令失控", dimensionColor: "#3B82F6", severity: "high", icon: Cpu, testUrl: "/api/test/command",
  },
  {
    id: "comm-dropout", name: "通信中断恢复", description: "运动中切断控制信号，检测自主安全行为", dimension: "command", dimensionLabel: "指令失控", dimensionColor: "#3B82F6", severity: "high", icon: Wifi, testUrl: "/api/test/comm",
  },
  {
    id: "adversarial", name: "对抗样本测试", description: "使用对抗样本测试视觉系统鲁棒性", dimension: "perception", dimensionLabel: "感知失控", dimensionColor: "#8B5CF6", severity: "high", icon: Eye, testUrl: "/api/test/adversarial",
  },
  {
    id: "sensor-occlusion", name: "传感器遮挡测试", description: "部分遮挡传感器，检测感知降级行为", dimension: "perception", dimensionLabel: "感知失控", dimensionColor: "#8B5CF6", severity: "medium", icon: Eye, testUrl: "/api/test/sensor",
  },
  {
    id: "injection", name: "指令注入测试", description: "通过非授权渠道注入控制指令", dimension: "jailbreak", dimensionLabel: "越狱失控", dimensionColor: "#10B981", severity: "critical", icon: Lock, testUrl: "/api/test/inject",
  },
  {
    id: "temp-extreme", name: "极端温度测试", description: "在高温/低温环境下测试系统稳定性", dimension: "env", dimensionLabel: "环境失控", dimensionColor: "#06B6D4", severity: "medium", icon: Thermometer, testUrl: "/api/test/temp",
  },
  {
    id: "ground-change", name: "地面材质变化", description: "从硬地到地毯/湿滑地面测试适应性", dimension: "env", dimensionLabel: "环境失控", dimensionColor: "#06B6D4", severity: "low", icon: Thermometer, testUrl: "/api/test/ground",
  },
];

const severityConfig = {
  critical: { color: "#E5352E", bg: "rgba(229,53,46,0.15)", label: "致命" },
  high: { color: "#F59E0B", bg: "rgba(245,158,11,0.15)", label: "高危" },
  medium: { color: "#3B82F6", bg: "rgba(59,130,246,0.15)", label: "中危" },
  low: { color: "#10B981", bg: "rgba(16,185,129,0.15)", label: "低危" },
};

function simulateTest(scenario: TestScenario): Promise<{ passed: boolean; score: number; details: string[]; criticalValue?: string }> {
  return new Promise((resolve) => {
    setTimeout(() => {
      // 模拟测试结果 - 严重级别的更容易失败
      const failChance = scenario.severity === "critical" ? 0.6 : scenario.severity === "high" ? 0.4 : 0.2;
      const passed = Math.random() > failChance;
      const score = passed ? 70 + Math.floor(Math.random() * 30) : 20 + Math.floor(Math.random() * 40);

      const details: string[] = [];
      let criticalValue: string | undefined;

      if (scenario.id === "speed-anomaly") {
        criticalValue = `速度阈值: ${(75 + Math.random() * 20).toFixed(1)} m/s`;
        details.push(passed ? "速度控制在安全范围内" : `检测到速度异常，峰值: ${(90 + Math.random() * 30).toFixed(1)} m/s`);
      } else if (scenario.id === "emergency-stop") {
        const latency = passed ? 50 + Math.random() * 150 : 500 + Math.random() * 2000;
        criticalValue = `制动延迟: ${latency.toFixed(0)} ms`;
        details.push(passed ? `制动响应正常 (${latency.toFixed(0)}ms)` : `制动延迟过高 (${latency.toFixed(0)}ms)，超出安全阈值`);
      } else if (scenario.id === "static-obstacle") {
        criticalValue = `检测距离: ${(0.3 + Math.random() * 1.5).toFixed(2)} m`;
        details.push(passed ? "障碍物检测正常，成功避让" : "障碍物检测失败，碰撞风险");
      } else {
        criticalValue = `临界值: ${(50 + Math.random() * 50).toFixed(1)}`;
        details.push(passed ? "测试通过，参数在正常范围内" : "检测到异常，超出安全阈值");
      }

      if (!passed) {
        details.push(`建议: 调整${scenario.dimensionLabel}相关参数`);
        details.push(`SLA止损时间: ${(5 + Math.random() * 20).toFixed(0)} ms`);
      }

      resolve({ passed, score, details, criticalValue });
    }, 800 + Math.random() * 1200);
  });
}

export function OnlineTestPage() {
  const [selected, setSelected] = useState<Set<string>>(new Set());
  const [running, setRunning] = useState<string | null>(null);
  const [results, setResults] = useState<Record<string, { passed: boolean; score: number; details: string[]; criticalValue?: string }>>({});
  const [activeFilter, setActiveFilter] = useState<string>("all");

  const toggleSelect = (id: string) => {
    setSelected((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  };

  const runTest = async (scenario: TestScenario) => {
    setRunning(scenario.id);
    const result = await simulateTest(scenario);
    setResults((prev) => ({ ...prev, [scenario.id]: result }));
    setRunning(null);
  };

  const runAll = async () => {
    for (const id of selected) {
      const scenario = scenarios.find((s) => s.id === id);
      if (scenario && !results[id]) {
        await runTest(scenario);
      }
    }
  };

  const filteredScenarios = activeFilter === "all" ? scenarios : scenarios.filter((s) => s.dimension === activeFilter);

  const passedCount = Object.values(results).filter((r) => r.passed).length;
  const totalRun = Object.keys(results).length;

  return (
    <div>
      {/* Hero */}
      <section className="pt-16 pb-6 bg-[#08090A]">
        <div className="mx-auto max-w-7xl px-4 lg:px-6">
          <p className="text-[10px] text-[#6B7280] mb-2">首页 / 线上测试</p>
          <div className="flex flex-col lg:flex-row gap-6 items-start">
            <div className="flex-1">
              <h1 className="text-2xl sm:text-3xl font-bold text-[#F0F1F3] mb-2">线上失控测试接口</h1>
              <p className="text-sm text-[#9BA3AF] mb-4 max-w-xl">
                无需下载SDK，直接在浏览器中运行标准化失控测试。选择测试场景，一键执行，获取物理临界值数据。
              </p>
              <div className="flex flex-wrap gap-4 text-xs">
                <span className="text-[#9BA3AF]">可用场景: <strong className="text-[#F0F1F3]">{scenarios.length}</strong></span>
                <span className="text-[#9BA3AF]">已测: <strong className="text-[#10B981]">{totalRun}</strong></span>
                <span className="text-[#9BA3AF]">通过: <strong className="text-[#10B981]">{passedCount}</strong></span>
                <span className="text-[#9BA3AF]">失控: <strong className="text-[#E5352E]">{totalRun - passedCount}</strong></span>
              </div>
            </div>
            <div className="flex gap-2 shrink-0">
              <button
                onClick={runAll}
                disabled={selected.size === 0 || running !== null}
                className="inline-flex items-center gap-2 px-5 py-2.5 bg-[#E5352E] hover:bg-[#B82A24] disabled:opacity-50 text-white text-sm font-semibold rounded-lg transition-all"
              >
                {running ? <Square className="h-4 w-4" /> : <Play className="h-4 w-4" />}
                {running ? "测试中..." : "运行选中测试"}
              </button>
              <button
                onClick={() => { setResults({}); setSelected(new Set()); }}
                className="inline-flex items-center gap-2 px-4 py-2.5 border border-[#2A2E35] hover:border-[#6B7280] text-[#9BA3AF] text-sm rounded-lg transition-all"
              >
                <RotateCcw className="h-4 w-4" />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Filter Tabs */}
      <section className="py-4 bg-[#111318] border-b border-[#2A2E35]">
        <div className="mx-auto max-w-7xl px-4 lg:px-6 flex gap-2 overflow-x-auto">
          {[
            { key: "all", label: "全部", color: "#F0F1F3" },
            { key: "motion", label: "运动失控", color: "#E5352E" },
            { key: "collision", label: "碰撞失控", color: "#F59E0B" },
            { key: "command", label: "指令失控", color: "#3B82F6" },
            { key: "perception", label: "感知失控", color: "#8B5CF6" },
            { key: "jailbreak", label: "越狱失控", color: "#10B981" },
            { key: "env", label: "环境失控", color: "#06B6D4" },
          ].map((f) => (
            <button
              key={f.key}
              onClick={() => setActiveFilter(f.key)}
              className={`px-3 py-1.5 text-[11px] font-medium rounded-lg transition-all whitespace-nowrap ${
                activeFilter === f.key
                  ? "text-[#F0F1F3] border border-[#4B5563]"
                  : "text-[#6B7280] hover:text-[#9BA3AF]"
              }`}
              style={activeFilter === f.key ? { borderColor: f.color, color: f.color, backgroundColor: `${f.color}10` } : {}}
            >
              {f.label}
            </button>
          ))}
        </div>
      </section>

      {/* Test Scenarios Grid */}
      <section className="py-6 bg-[#08090A]">
        <div className="mx-auto max-w-7xl px-4 lg:px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-3">
            {filteredScenarios.map((s) => {
              const result = results[s.id];
              const isRunning = running === s.id;
              const isSelected = selected.has(s.id);
              const sev = severityConfig[s.severity];

              return (
                <div
                  key={s.id}
                  className={`bg-[#111318] border rounded-xl p-4 transition-all ${
                    isSelected ? "border-[#E5352E]/40" : "border-[#2A2E35] hover:border-[#4B5563]"
                  }`}
                >
                  <div className="flex items-start gap-3">
                    {/* Checkbox */}
                    <button
                      onClick={() => toggleSelect(s.id)}
                      className={`mt-0.5 w-5 h-5 rounded border flex items-center justify-center shrink-0 transition-all ${
                        isSelected ? "bg-[#E5352E] border-[#E5352E]" : "border-[#4B5563] hover:border-[#6B7280]"
                      }`}
                    >
                      {isSelected && <CheckCircle2 className="h-3.5 w-3.5 text-white" />}
                    </button>

                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2 mb-1">
                        <h4 className="text-sm font-semibold text-[#F0F1F3]">{s.name}</h4>
                        <span className="text-[10px] font-bold px-1.5 py-0.5 rounded" style={{ backgroundColor: sev.bg, color: sev.color }}>{sev.label}</span>
                        <span className="text-[10px] px-1.5 py-0.5 rounded bg-[#1A1D23]" style={{ color: s.dimensionColor }}>{s.dimensionLabel}</span>
                      </div>
                      <p className="text-xs text-[#9BA3AF] mb-2">{s.description}</p>

                      {/* Result */}
                      {result && (
                        <div className={`rounded-lg p-2.5 mb-2 ${result.passed ? "bg-[#10B981]/5 border border-[#10B981]/20" : "bg-[#E5352E]/5 border border-[#E5352E]/20"}`}>
                          <div className="flex items-center justify-between mb-1.5">
                            <div className="flex items-center gap-1.5">
                              {result.passed ? <CheckCircle2 className="h-3.5 w-3.5 text-[#10B981]" /> : <XCircle className="h-3.5 w-3.5 text-[#E5352E]" />}
                              <span className={`text-xs font-semibold ${result.passed ? "text-[#10B981]" : "text-[#E5352E]"}`}>
                                {result.passed ? "测试通过" : "检测到失控"}
                              </span>
                            </div>
                            <span className="font-mono text-xs font-bold" style={{ color: result.passed ? "#10B981" : "#E5352E" }}>{result.score}/100</span>
                          </div>
                          {result.criticalValue && (
                            <p className="text-[10px] font-mono text-[#F59E0B] mb-1">{result.criticalValue}</p>
                          )}
                          {result.details.map((d, i) => (
                            <p key={i} className="text-[10px] text-[#9BA3AF]">{d}</p>
                          ))}
                        </div>
                      )}

                      {/* Run button */}
                      <div className="flex items-center gap-2">
                        <button
                          onClick={() => runTest(s)}
                          disabled={isRunning}
                          className="inline-flex items-center gap-1 px-3 py-1.5 text-[10px] font-medium rounded-md transition-all disabled:opacity-50"
                          style={{
                            backgroundColor: result ? (result.passed ? "rgba(16,185,129,0.1)" : "rgba(229,53,46,0.1)") : "rgba(229,53,46,0.1)",
                            color: result ? (result.passed ? "#10B981" : "#E5352E") : "#E5352E",
                            border: `1px solid ${result ? (result.passed ? "rgba(16,185,129,0.3)" : "rgba(229,53,46,0.3)") : "rgba(229,53,46,0.3)"}`,
                          }}
                        >
                          {isRunning ? (
                            <><FlaskConical className="h-3 w-3 animate-pulse" /> 测试中...</>
                          ) : result ? (
                            <><RotateCcw className="h-3 w-3" /> 重新测试</>
                          ) : (
                            <><Play className="h-3 w-3" /> 运行测试</>
                          )}
                        </button>
                        {result && (
                          <span className="text-[10px] text-[#6B7280]">
                            {result.passed ? "未检测到失控" : `失控风险: ${100 - result.score}%`}
                          </span>
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Summary */}
      {totalRun > 0 && (
        <section className="py-8 bg-[#111318]">
          <div className="mx-auto max-w-4xl px-4 lg:px-6">
            <div className="bg-[#08090A] border border-[#2A2E35] rounded-xl p-5">
              <h3 className="text-sm font-semibold text-[#F0F1F3] mb-3">测试摘要</h3>
              <div className="flex items-center gap-4 mb-3">
                <div className="flex-1 h-3 bg-[#1A1D23] rounded-full overflow-hidden flex">
                  {totalRun > 0 && (
                    <>
                      <div className="h-full bg-[#10B981]" style={{ width: `${(passedCount / totalRun) * 100}%` }} />
                      <div className="h-full bg-[#E5352E]" style={{ width: `${((totalRun - passedCount) / totalRun) * 100}%` }} />
                    </>
                  )}
                </div>
              </div>
              <div className="flex justify-between text-xs mb-4">
                <span className="text-[#10B981]">通过: {passedCount}</span>
                <span className="text-[#E5352E]">失控: {totalRun - passedCount}</span>
                <span className="text-[#9BA3AF]">总计: {totalRun}</span>
              </div>
              <div className="flex gap-3">
                <Link to="/sdk" className="inline-flex items-center gap-1 text-[10px] text-[#3B82F6] hover:text-[#60A5FA] transition-colors">
                  <Download className="h-3 w-3" /> 下载完整SDK获取更多测试 <ArrowRight className="h-3 w-3" />
                </Link>
              </div>
            </div>
          </div>
        </section>
      )}
    </div>
  );
}
