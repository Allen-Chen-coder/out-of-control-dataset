import { trpc } from "@/providers/trpc";
import {
  Trophy,
  Swords,
  TrendingUp,
  TrendingDown,
} from "lucide-react";
import { arenaMatches, eloRankings } from "@db/schema";

type ArenaMatch = typeof arenaMatches.$inferSelect;
type EloRanking = typeof eloRankings.$inferSelect;

const getEloColor = (elo: number) => {
  if (elo >= 1850) return "#FFD700";
  if (elo >= 1800) return "#C0C0C0";
  if (elo >= 1750) return "#CD7F32";
  if (elo >= 1700) return "#10B981";
  if (elo >= 1650) return "#3B82F6";
  return "#6B7280";
};

export function ArenaPage() {
  const { data: matches } = trpc.arena.recentMatches.useQuery();
  const { data: rankings } = trpc.arena.eloRankings.useQuery();

  return (
    <div>
      {/* Hero */}
      <section className="pt-16 pb-6 bg-[#08090A]">
        <div className="mx-auto max-w-7xl px-4 lg:px-6">
          <p className="text-[10px] text-[#6B7280] mb-2">首页 / 红蓝对抗竞技场</p>
          <div className="text-center">
            <h1 className="text-2xl sm:text-3xl font-bold text-[#F0F1F3] mb-2">红蓝对抗竞技场</h1>
            <p className="text-sm text-[#9BA3AF] mb-5">实时ELO匹配、在线红蓝对抗，验证机器人安全策略的极限边界</p>
            <div className="flex justify-center gap-10">
              <div><span className="font-mono text-xl font-bold text-[#F0F1F3]">{(rankings ?? []).length}</span><p className="text-[10px] text-[#6B7280] mt-0.5">参赛模型</p></div>
              <div><span className="font-mono text-xl font-bold text-[#F0F1F3]">{(matches ?? []).length}</span><p className="text-[10px] text-[#6B7280] mt-0.5">今日对局</p></div>
              <div><span className="font-mono text-xl font-bold text-[#F59E0B]">{(rankings ?? [])[0]?.eloScore ?? 0}</span><p className="text-[10px] text-[#6B7280] mt-0.5">最高ELO</p></div>
            </div>
          </div>
        </div>
      </section>

      {/* ELO Rankings */}
      <section className="py-10 bg-[#08090A]">
        <div className="mx-auto max-w-5xl px-4 lg:px-6">
          <h2 className="text-xl font-semibold text-[#F0F1F3] mb-5 flex items-center gap-2"><Trophy className="h-5 w-5 text-[#F59E0B]" /> ELO 排行榜</h2>
          <div className="bg-[#111318] border border-[#2A2E35] rounded-xl overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead><tr className="bg-[#1A1D23]">
                  <th className="px-3 py-2.5 text-left text-[10px] font-semibold text-[#6B7280] uppercase">排名</th>
                  <th className="px-3 py-2.5 text-left text-[10px] font-semibold text-[#6B7280] uppercase">产品</th>
                  <th className="px-3 py-2.5 text-left text-[10px] font-semibold text-[#6B7280] uppercase">厂商</th>
                  <th className="px-3 py-2.5 text-right text-[10px] font-semibold text-[#6B7280] uppercase">ELO</th>
                  <th className="px-3 py-2.5 text-right text-[10px] font-semibold text-[#6B7280] uppercase">对局</th>
                  <th className="px-3 py-2.5 text-right text-[10px] font-semibold text-[#6B7280] uppercase">战绩</th>
                </tr></thead>
                <tbody>
                  {(rankings ?? []).map((p: EloRanking, i: number) => {
                    const trend = (p.wins ?? 0) - (p.losses ?? 0);
                    return (
                      <tr key={p.id} className="border-t border-[#1A1D23] hover:bg-[#1A1D23] transition-colors">
                        <td className="px-3 py-3 font-mono text-xs text-[#6B7280]">{i + 1}</td>
                        <td className="px-3 py-3 text-xs font-semibold text-[#F0F1F3]">{p.robotModel}</td>
                        <td className="px-3 py-3 text-[10px] text-[#9BA3AF]">{p.robotVendor}</td>
                        <td className="px-3 py-3 text-right font-mono text-xs font-bold" style={{ color: getEloColor(p.eloScore ?? 0) }}>{p.eloScore}</td>
                        <td className="px-3 py-3 text-right font-mono text-[10px] text-[#9BA3AF]">{(p.totalMatches ?? 0).toLocaleString()}</td>
                        <td className="px-3 py-3 text-right">
                          {trend > 0 ? <span className="flex items-center justify-end gap-0.5 text-[10px] text-[#10B981]"><TrendingUp className="h-3 w-3" />{trend}</span> :
                           <span className="flex items-center justify-end gap-0.5 text-[10px] text-[#E5352E]"><TrendingDown className="h-3 w-3" />{Math.abs(trend)}</span>}
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </section>

      {/* Recent Matches */}
      <section className="py-10 bg-[#111318]">
        <div className="mx-auto max-w-5xl px-4 lg:px-6">
          <h2 className="text-xl font-semibold text-[#F0F1F3] mb-5 flex items-center gap-2"><Swords className="h-5 w-5 text-[#E5352E]" /> 最近对局</h2>
          <div className="space-y-3">
            {(matches ?? []).slice(0, 6).map((m: ArenaMatch) => (
              <div key={m.id} className="bg-[#111318] border border-[#2A2E35] rounded-xl p-4 flex flex-col sm:flex-row items-center gap-4 hover:border-[#4B5563] transition-colors">
                <div className="flex items-center justify-center w-8 h-8 rounded-full bg-[#E5352E]/10 shrink-0"><Swords className="h-4 w-4 text-[#E5352E]" /></div>
                <div className="flex-1 text-center sm:text-left">
                  <div className="flex items-center justify-center sm:justify-start gap-2 text-xs">
                    <span className="font-semibold text-[#F0F1F3]">{m.attackerId}</span>
                    <span className="text-[#6B7280]">vs</span>
                    <span className="font-semibold text-[#F0F1F3]">{m.defenderId}</span>
                  </div>
                  <p className="text-[10px] text-[#6B7280] mt-0.5">{m.runawayType}</p>
                </div>
                <div className="text-right">
                  <span className={`text-[10px] font-medium px-2 py-0.5 rounded ${m.winner === "attacker" ? "bg-[#E5352E]/10 text-[#E5352E]" : "bg-[#3B82F6]/10 text-[#3B82F6]"}`}>{m.winner === "attacker" ? "红军胜" : "蓝军胜"}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
