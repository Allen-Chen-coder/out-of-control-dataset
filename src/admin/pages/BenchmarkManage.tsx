import { trpc } from "../providers/trpc";
import { benchmarks } from "@db/schema";

type Benchmark = typeof benchmarks.$inferSelect;

const getScoreColor = (score: number) => {
  if (score >= 90) return "#10B981";
  if (score >= 75) return "#3B82F6";
  if (score >= 60) return "#F59E0B";
  return "#E5352E";
};

const gradeConfig: Record<string, { bg: string; text: string }> = {
  "RCI-3": { bg: "rgba(139,92,246,0.15)", text: "#8B5CF6" },
  "RCI-2": { bg: "rgba(16,185,129,0.15)", text: "#10B981" },
  "RCI-1": { bg: "rgba(59,130,246,0.15)", text: "#3B82F6" },
  "RCI-X": { bg: "rgba(229,53,46,0.15)", text: "#E5352E" },
};

const catLabels: Record<string, string> = {
  humanoid: "人形", quadruped: "四足", manipulator: "机械臂", agv: "AGV", drone: "无人机",
};

export function BenchmarkManage() {
  const { data: bmList, isLoading } = trpc.admin.benchmarkList.useQuery();

  return (
    <div>
      <div className="mb-6">
        <h1 className="text-lg font-bold text-[#F0F1F3]">评测管理</h1>
        <p className="text-xs text-[#6B7280] mt-0.5">失控安全评测排行榜数据</p>
      </div>

      {isLoading ? (
        <div className="text-center py-12 text-xs text-[#4B5563]">加载中...</div>
      ) : (
        <div className="bg-[#111827] border border-[#1f2937] rounded-xl overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead><tr className="bg-[#1a2236]">
                <th className="px-3 py-2.5 text-left text-[10px] font-semibold text-[#6B7280]">排名</th>
                <th className="px-3 py-2.5 text-left text-[10px] font-semibold text-[#6B7280]">产品</th>
                <th className="px-3 py-2.5 text-left text-[10px] font-semibold text-[#6B7280]">厂商</th>
                <th className="px-3 py-2.5 text-center text-[10px] font-semibold text-[#6B7280]">类型</th>
                <th className="px-3 py-2.5 text-right text-[10px] font-semibold text-[#6B7280]">综合分</th>
                <th className="px-3 py-2.5 text-right text-[10px] font-semibold text-[#6B7280]">运动</th>
                <th className="px-3 py-2.5 text-right text-[10px] font-semibold text-[#6B7280]">碰撞</th>
                <th className="px-3 py-2.5 text-right text-[10px] font-semibold text-[#6B7280]">指令</th>
                <th className="px-3 py-2.5 text-right text-[10px] font-semibold text-[#6B7280]">越狱</th>
                <th className="px-3 py-2.5 text-right text-[10px] font-semibold text-[#6B7280]">感知</th>
                <th className="px-3 py-2.5 text-center text-[10px] font-semibold text-[#6B7280]">等级</th>
              </tr></thead>
              <tbody>
                {(bmList ?? []).map((bm: Benchmark, i: number) => {
                  const g = gradeConfig[bm.grade ?? ""] ?? gradeConfig["RCI-1"];
                  return (
                    <tr key={bm.id} className="border-t border-[#1f2937] hover:bg-[#1a2236]/50">
                      <td className="px-3 py-2.5 font-mono text-xs font-bold" style={{ color: i < 3 ? ["#FFD700", "#C0C0C0", "#CD7F32"][i] : "#6B7280" }}>{i + 1}</td>
                      <td className="px-3 py-2.5 text-xs font-semibold text-[#F0F1F3]">{bm.robotModel}</td>
                      <td className="px-3 py-2.5 text-[10px] text-[#9BA3AF]">{bm.robotVendor}</td>
                      <td className="px-3 py-2.5 text-center text-[10px] text-[#9BA3AF]">{catLabels[bm.category ?? ""] ?? bm.category}</td>
                      <td className="px-3 py-2.5 text-right font-mono text-xs font-bold" style={{ color: getScoreColor(Number(bm.overallScore ?? 0)) }}>{bm.overallScore}</td>
                      <td className="px-3 py-2.5 text-right font-mono text-[10px] text-[#9BA3AF]">{bm.motionRunawayScore}</td>
                      <td className="px-3 py-2.5 text-right font-mono text-[10px] text-[#9BA3AF]">{bm.collisionRunawayScore}</td>
                      <td className="px-3 py-2.5 text-right font-mono text-[10px] text-[#9BA3AF]">{bm.commandRunawayScore}</td>
                      <td className="px-3 py-2.5 text-right font-mono text-[10px] text-[#9BA3AF]">{bm.jailbreakRunawayScore}</td>
                      <td className="px-3 py-2.5 text-right font-mono text-[10px] text-[#9BA3AF]">{bm.perceptionRunawayScore}</td>
                      <td className="px-3 py-2.5 text-center">
                        <span className="text-[10px] font-bold px-1.5 py-0.5 rounded" style={{ backgroundColor: g.bg, color: g.text }}>{bm.grade}</span>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
}
