import { trpc } from "@/providers/trpc";
import { Star } from "lucide-react";
const badges = [
  { id: "1", name: "初出茅庐", desc: "完成首次贡献", icon: "Sprout", color: "#10B981", holders: 1293 },
  { id: "2", name: "数据达人", desc: "累计上传 10 个数据集", icon: "BarChart3", color: "#3B82F6", holders: 234 },
  { id: "3", name: "标注专家", desc: "累计标注 10,000 条数据", icon: "Tag", color: "#8B5CF6", holders: 156 },
  { id: "4", name: "对抗之王", desc: "Arena ELO 达到 1800 分", icon: "Swords", color: "#E5352E", holders: 48 },
  { id: "5", name: "安全先锋", desc: "首个完成 RCI-3 认证", icon: "ShieldCheck", color: "#10B981", holders: 89 },
  { id: "6", name: "核心贡献者", desc: "PR 被合并 10 次", icon: "Gem", color: "#F59E0B", holders: 67 },
  { id: "7", name: "社区领袖", desc: "Reputation 排名前 1%", icon: "Crown", color: "#FFD700", holders: 13 },
  { id: "8", name: "安全守护者", desc: "连续贡献 30 天", icon: "Lock", color: "#3B82F6", holders: 112 },
];

const typeConfig: Record<string, { color: string; label: string }> = {
  dataset: { color: "#3B82F6", label: "数据集" },
  benchmark: { color: "#F59E0B", label: "评测" },
  arena: { color: "#E5352E", label: "对抗" },
  cert: { color: "#10B981", label: "认证" },
  annotation: { color: "#8B5CF6", label: "标注" },
  badge: { color: "#FFD700", label: "徽章" },
};

export function CommunityPage() {
  const { data: contributors } = trpc.community.contributors.useQuery();
  const { data: activities } = trpc.community.activities.useQuery();
  const { data: stats } = trpc.community.stats.useQuery();

  const getRankStyle = (rank: number) => {
    if (rank === 1) return "#FFD700";
    if (rank === 2) return "#C0C0C0";
    if (rank === 3) return "#CD7F32";
    return "#6B7280";
  };

  return (
    <div>
      <section className="pt-16 pb-6 bg-[#08090A]">
        <div className="mx-auto max-w-7xl px-4 lg:px-6 text-center">
          <p className="text-[10px] text-[#6B7280] mb-2">首页 / 社区中心</p>
          <h1 className="text-2xl sm:text-3xl font-bold text-[#F0F1F3] mb-2">社区中心</h1>
          <p className="text-sm text-[#9BA3AF] mb-5">与全球 <span className="text-[#8B5CF6] font-semibold">{(stats?.contributors ?? 0).toLocaleString()}</span> 位贡献者共建具身智能安全未来</p>
          <div className="flex justify-center gap-8 mb-6 flex-wrap">
            <div><span className="font-mono text-xl font-bold text-[#8B5CF6]">{(stats?.contributors ?? 0).toLocaleString()}</span><p className="text-[10px] text-[#6B7280] mt-0.5">贡献者</p></div>
            <div><span className="font-mono text-xl font-bold text-[#3B82F6]">{(stats?.activities ?? 0).toLocaleString()}</span><p className="text-[10px] text-[#6B7280] mt-0.5">次贡献</p></div>
            <div><span className="font-mono text-xl font-bold text-[#10B981]">156</span><p className="text-[10px] text-[#6B7280] mt-0.5">位核心贡献者</p></div>
            <div><span className="font-mono text-xl font-bold text-[#F59E0B]">23</span><p className="text-[10px] text-[#6B7280] mt-0.5">本周新成员</p></div>
          </div>
        </div>
      </section>

      {/* Contributor Table */}
      <section className="py-10 bg-[#08090A]">
        <div className="mx-auto max-w-7xl px-4 lg:px-6">
          <h2 className="text-xl font-semibold text-[#F0F1F3] mb-5">贡献者排行榜</h2>
          <div className="flex flex-col lg:flex-row gap-6">
            <div className="flex-1 bg-[#111318] border border-[#2A2E35] rounded-xl overflow-hidden">
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead><tr className="bg-[#1A1D23]">
                    <th className="px-3 py-2.5 text-left text-[10px] font-semibold text-[#6B7280] uppercase">排名</th>
                    <th className="px-3 py-2.5 text-left text-[10px] font-semibold text-[#6B7280] uppercase">用户</th>
                    <th className="px-3 py-2.5 text-right text-[10px] font-semibold text-[#6B7280] uppercase">贡献值</th>
                    <th className="px-3 py-2.5 text-right text-[10px] font-semibold text-[#6B7280] uppercase">数据集</th>
                    <th className="px-3 py-2.5 text-right text-[10px] font-semibold text-[#6B7280] uppercase">标注</th>
                    <th className="px-3 py-2.5 text-right text-[10px] font-semibold text-[#6B7280] uppercase">评测</th>
                  </tr></thead>
                  <tbody>
                    {(contributors ?? []).map((c, i) => (
                      <tr key={c.id} className="border-t border-[#1A1D23] hover:bg-[#1A1D23]/60">
                        <td className="px-3 py-3"><span className="font-mono text-sm font-bold" style={{ color: getRankStyle(i + 1) }}>{i < 3 ? ["🥇", "🥈", "🥉"][i] : i + 1}</span></td>
                        <td className="px-3 py-3 flex items-center gap-2">
                          <div className="w-7 h-7 rounded-full bg-gradient-to-br from-[#E5352E] to-[#F59E0B] flex items-center justify-center text-[10px] font-bold text-white">{c.name.charAt(0).toUpperCase()}</div>
                          <span className="text-xs font-semibold text-[#F0F1F3]">{c.name}</span>
                        </td>
                        <td className="px-3 py-3 text-right font-mono text-xs font-bold text-[#8B5CF6]">{(c.reputation ?? 0).toLocaleString()}</td>
                        <td className="px-3 py-3 text-right font-mono text-[10px] text-[#9BA3AF]">{c.datasets}</td>
                        <td className="px-3 py-3 text-right font-mono text-[10px] text-[#9BA3AF]">{((c.annotations ?? 0) / 1000).toFixed(1)}k</td>
                        <td className="px-3 py-3 text-right font-mono text-[10px] text-[#9BA3AF]">{c.benchmarks}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
            <div className="w-full lg:w-64 shrink-0 bg-[#111318] border border-[#2A2E35] rounded-xl p-4">
              <h3 className="text-sm font-semibold text-[#F0F1F3] mb-3">社区统计</h3>
              <div className="mb-4">
                <p className="text-[10px] text-[#6B7280] mb-2">本周最活跃</p>
                {[
                  { name: "hri_lab", points: 1234 },
                  { name: "ai_safety_lab", points: 987 },
                  { name: "xiaomi_robot", points: 756 },
                ].map((u, i) => (
                  <div key={u.name} className="flex justify-between text-xs py-1"><span className="text-[#F0F1F3]">{i + 1}. {u.name}</span><span className="font-mono text-[10px] text-[#10B981]">+{u.points} pts</span></div>
                ))}
              </div>
              <p className="text-[10px] text-[#6B7280] mb-2">贡献分布</p>
              {[
                { label: "数据集", pct: 35, color: "#3B82F6" },
                { label: "标注", pct: 40, color: "#8B5CF6" },
                { label: "评测", pct: 15, color: "#F59E0B" },
                { label: "对抗", pct: 10, color: "#E5352E" },
              ].map((item) => (
                <div key={item.label} className="flex items-center gap-2 mb-1.5"><span className="text-[10px] text-[#9BA3AF] w-10">{item.label}</span>
                  <div className="flex-1 h-1.5 bg-[#1A1D23] rounded-full overflow-hidden"><div className="h-full rounded-full" style={{ width: `${item.pct}%`, backgroundColor: item.color }} /></div>
                  <span className="text-[10px] text-[#6B7280] w-6 text-right">{item.pct}%</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Badge Grid */}
      <section className="py-10 bg-[#111318]">
        <div className="mx-auto max-w-7xl px-4 lg:px-6">
          <div className="text-center mb-6"><h2 className="text-xl font-semibold text-[#F0F1F3]">徽章系统</h2><p className="text-xs text-[#9BA3AF] mt-1">通过贡献解锁专属徽章，展示你的专业成就</p></div>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
            {badges.map((badge) => (
              <div key={badge.id} className="bg-[#1A1D23] rounded-xl p-4 text-center border border-[#2A2E35] hover:border-[#E5352E]/30 transition-all">
                <div className="w-9 h-9 rounded-lg flex items-center justify-center mx-auto mb-2" style={{ backgroundColor: `${badge.color}15` }}>
                  <Star className="h-5 w-5" style={{ color: badge.color }} />
                </div>
                <h4 className="text-sm font-semibold text-[#F0F1F3] mb-0.5">{badge.name}</h4>
                <p className="text-[10px] text-[#9BA3AF] mb-2">{badge.desc}</p>
                <span className="text-[10px] text-[#4B5563]">{badge.holders} 人已解锁</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Activity Feed */}
      <section className="py-10 bg-[#08090A]">
        <div className="mx-auto max-w-3xl px-4 lg:px-6">
          <h2 className="text-xl font-semibold text-[#F0F1F3] mb-5">最新动态</h2>
          <div className="bg-[#111318] border border-[#2A2E35] rounded-xl overflow-hidden">
            {(activities ?? []).map((a) => {
              const cfg = typeConfig[a.type] ?? typeConfig.dataset;
              return (
                <div key={a.id} className="flex items-start gap-3 px-4 py-3 border-b border-[#1A1D23] last:border-0 hover:bg-[#1A1D23]/50 transition-colors cursor-pointer">
                  <div className="shrink-0 w-8 h-8 rounded-lg flex items-center justify-center mt-0.5" style={{ backgroundColor: `${cfg.color}10` }}>
                    <span className="text-xs font-bold" style={{ color: cfg.color }}>{cfg.label.charAt(0)}</span>
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="text-xs text-[#F0F1F3]"><span className="text-[#9BA3AF] font-medium">{a.userName}</span> {a.title}</p>
                    <p className="text-[11px] text-[#6B7280] mt-0.5">{a.detail}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
}
