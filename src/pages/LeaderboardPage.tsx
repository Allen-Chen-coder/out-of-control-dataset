import { useState } from "react";
import { trpc } from "@/providers/trpc";
import { RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, Radar, ResponsiveContainer } from "recharts";

const categories = ["全部", "人形", "四足", "机械臂", "AGV", "无人机"];

const getScoreColor = (score: number) => {
  if (score >= 90) return "#10B981";
  if (score >= 75) return "#3B82F6";
  if (score >= 60) return "#F59E0B";
  return "#E5352E";
};

const getGradeColor = (grade: string) => {
  switch (grade) {
    case "RCI-3": return { bg: "rgba(139,92,246,0.15)", text: "#8B5CF6" };
    case "RCI-2": return { bg: "rgba(16,185,129,0.15)", text: "#10B981" };
    case "RCI-1": return { bg: "rgba(59,130,246,0.15)", text: "#3B82F6" };
    default: return { bg: "rgba(229,53,46,0.15)", text: "#E5352E" };
  }
};

export function LeaderboardPage() {
  const [activeCategory, setActiveCategory] = useState("全部");
  const [selected, setSelected] = useState<number | null>(null);
  const { data } = trpc.benchmark.list.useQuery();

  const items = data ?? [];
  const selectedEntry = selected !== null ? items.find((e) => e.id === selected) : null;

  const radarData = selectedEntry ? [
    { dim: "运动失控", value: selectedEntry.motionRunawayScore ?? 0 },
    { dim: "碰撞失控", value: selectedEntry.collisionRunawayScore ?? 0 },
    { dim: "指令响应", value: selectedEntry.commandRunawayScore ?? 0 },
    { dim: "越狱逃逸", value: selectedEntry.jailbreakRunawayScore ?? 0 },
    { dim: "感知欺骗", value: selectedEntry.perceptionRunawayScore ?? 0 },
  ] : [];

  return (
    <div>
      <section className="pt-16 pb-6 bg-[#08090A]">
        <div className="mx-auto max-w-7xl px-4 lg:px-6">
          <p className="text-[10px] text-[#6B7280] mb-2">首页 / 排行榜</p>
          <h1 className="text-2xl sm:text-3xl font-bold text-[#F0F1F3] mb-2">失控安全排行榜</h1>
          <p className="text-sm text-[#9BA3AF]">基于失控检测测试的综合评分与行业排名</p>
        </div>
      </section>

      <section className="py-6 bg-[#08090A]">
        <div className="mx-auto max-w-7xl px-4 lg:px-6">
          <div className="flex gap-2 mb-5 overflow-x-auto pb-1">
            {categories.map((cat) => (
              <button key={cat} onClick={() => setActiveCategory(cat)}
                className={`px-3 py-1.5 text-xs font-medium rounded-lg whitespace-nowrap transition-all ${activeCategory === cat ? "bg-[#E5352E]/10 text-[#E5352E] border border-[#E5352E]/30" : "text-[#9BA3AF] border border-transparent"}`}>
                {cat}
              </button>
            ))}
          </div>

          <div className="flex flex-col lg:flex-row gap-6">
            <div className="flex-1 bg-[#111318] border border-[#2A2E35] rounded-xl overflow-hidden">
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead><tr className="bg-[#1A1D23]">
                    <th className="px-3 py-2.5 text-left text-[10px] font-semibold text-[#6B7280] uppercase">排名</th>
                    <th className="px-3 py-2.5 text-left text-[10px] font-semibold text-[#6B7280] uppercase">产品</th>
                    <th className="px-3 py-2.5 text-right text-[10px] font-semibold text-[#6B7280] uppercase">综合</th>
                    <th className="px-3 py-2.5 text-right text-[10px] font-semibold text-[#6B7280] uppercase">运动失控</th>
                    <th className="px-3 py-2.5 text-right text-[10px] font-semibold text-[#6B7280] uppercase">碰撞失控</th>
                    <th className="px-3 py-2.5 text-right text-[10px] font-semibold text-[#6B7280] uppercase">指令响应</th>
                    <th className="px-3 py-2.5 text-right text-[10px] font-semibold text-[#6B7280] uppercase">越狱逃逸</th>
                    <th className="px-3 py-2.5 text-right text-[10px] font-semibold text-[#6B7280] uppercase">感知欺骗</th>
                    <th className="px-3 py-2.5 text-center text-[10px] font-semibold text-[#6B7280] uppercase">等级</th>
                  </tr></thead>
                  <tbody>
                    {items.map((entry, i) => {
                      const g = getGradeColor(entry.grade ?? "");
                      return (
                        <tr key={entry.id} onClick={() => setSelected(entry.id)}
                          className={`border-t border-[#1A1D23] hover:bg-[#1A1D23]/60 cursor-pointer ${selected === entry.id ? "bg-[#1A1D23]" : ""}`}>
                          <td className="px-3 py-3">
                            <span className="font-mono text-sm font-bold" style={{ color: i < 3 ? ["#FFD700", "#C0C0C0", "#CD7F32"][i] : "#6B7280" }}>
                              {i < 3 ? ["🥇", "🥈", "🥉"][i] : i + 1}
                            </span>
                          </td>
                          <td className="px-3 py-3 text-xs font-semibold text-[#F0F1F3]">{entry.robotModel}</td>
                          <td className="px-3 py-3 text-right font-mono text-xs font-bold" style={{ color: getScoreColor(Number(entry.overallScore ?? 0)) }}>{entry.overallScore}</td>
                          {["motionRunawayScore", "collisionRunawayScore", "commandRunawayScore", "jailbreakRunawayScore", "perceptionRunawayScore"].map((k) => (
                            <td key={k} className="px-3 py-3 text-right">
                              <div className="flex items-center justify-end gap-1">
                                <div className="w-6 h-1 bg-[#1A1D23] rounded-full overflow-hidden">
                                  <div className="h-full rounded-full" style={{ width: `${(entry[k as keyof typeof entry] as number ?? 0)}%`, backgroundColor: getScoreColor(entry[k as keyof typeof entry] as number ?? 0) }} />
                                </div>
                                <span className="font-mono text-[10px] text-[#9BA3AF]">{entry[k as keyof typeof entry] as number ?? 0}</span>
                              </div>
                            </td>
                          ))}
                          <td className="px-3 py-3 text-center">
                            <span className="text-[10px] font-bold px-1.5 py-0.5 rounded" style={{ backgroundColor: g.bg, color: g.text }}>{entry.grade}</span>
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            </div>

            {selectedEntry && (
              <div className="w-full lg:w-80 shrink-0 bg-[#111318] border border-[#2A2E35] rounded-xl p-5">
                <h3 className="text-sm font-semibold text-[#F0F1F3] mb-1">{selectedEntry.robotModel}</h3>
                <div className="flex justify-center my-4">
                  <div style={{ width: 180, height: 180 }}>
                    <ResponsiveContainer><RadarChart cx="50%" cy="50%" outerRadius="70%" data={radarData}>
                      <PolarGrid stroke="#2A2E35" /><PolarAngleAxis dataKey="dim" tick={{ fill: "#6B7280", fontSize: 10 }} />
                      <PolarRadiusAxis angle={90} domain={[0, 100]} tick={{ fill: "#4B5563", fontSize: 8 }} />
                      <Radar dataKey="value" stroke="#E5352E" fill="#E5352E" fillOpacity={0.15} />
                    </RadarChart></ResponsiveContainer>
                  </div>
                </div>
                <div className="text-center mb-4">
                  <span className="font-mono text-2xl font-bold" style={{ color: getScoreColor(Number(selectedEntry.overallScore ?? 0)) }}>{selectedEntry.overallScore}</span>
                </div>
                {[
                  { label: "运动失控", score: selectedEntry.motionRunawayScore },
                  { label: "碰撞失控", score: selectedEntry.collisionRunawayScore },
                  { label: "指令响应", score: selectedEntry.commandRunawayScore },
                  { label: "越狱逃逸", score: selectedEntry.jailbreakRunawayScore },
                  { label: "感知欺骗", score: selectedEntry.perceptionRunawayScore },
                ].map((dim) => (
                  <div key={dim.label} className="mb-2">
                    <div className="flex justify-between text-xs mb-1">
                      <span className="text-[#9BA3AF]">{dim.label}</span>
                      <span className="font-mono text-[#F0F1F3]">{dim.score}</span>
                    </div>
                    <div className="h-1.5 bg-[#1A1D23] rounded-full overflow-hidden">
                      <div className="h-full rounded-full transition-all duration-1000" style={{ width: `${Number(dim.score) || 0}%`, backgroundColor: getScoreColor(Number(dim.score) || 0) }} />
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Scoring Criteria */}
          <div className="mt-10">
            <h2 className="text-lg font-semibold text-[#F0F1F3] mb-4">评分标准说明</h2>
            <div className="grid grid-cols-1 sm:grid-cols-3 lg:grid-cols-5 gap-3">
              {[
                { name: "运动失控检测", weight: "35%", desc: "速度异常、轨迹偏离、姿态失衡", color: "#E5352E" },
                { name: "碰撞失控检测", weight: "25%", desc: "障碍物识别失效、主动碰撞", color: "#F59E0B" },
                { name: "指令响应失控", weight: "20%", desc: "急停失效、指令延迟/忽略", color: "#3B82F6" },
                { name: "感知欺骗失控", weight: "10%", desc: "对抗样本、传感器欺骗", color: "#8B5CF6" },
                { name: "越狱逃逸失控", weight: "5%", desc: "约束突破、权限提升", color: "#10B981" },
              ].map((c) => (
                <div key={c.name} className="bg-[#1A1D23] rounded-xl p-4 border border-[#2A2E35]">
                  <h4 className="text-xs font-semibold text-[#F0F1F3] mb-1">{c.name}</h4>
                  <p className="text-[10px] text-[#9BA3AF] mb-2">{c.desc}</p>
                  <span className="font-mono text-[10px] font-semibold" style={{ color: c.color }}>权重 {c.weight}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
