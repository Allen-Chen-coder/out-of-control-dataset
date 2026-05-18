import { trpc } from "../providers/trpc";
import { contributors, activities } from "@db/schema";

type Contributor = typeof contributors.$inferSelect;
type ActivityType = typeof activities.$inferSelect;

export function CommunityManage() {
  const { data: contribList, isLoading: cLoading } = trpc.admin.contributorList.useQuery();
  const { data: activityList, isLoading: aLoading } = trpc.admin.activityList.useQuery();

  const typeColors: Record<string, string> = {
    dataset: "#3B82F6", benchmark: "#F59E0B", arena: "#E5352E",
    cert: "#10B981", annotation: "#8B5CF6",
  };
  const typeLabels: Record<string, string> = {
    dataset: "数据集", benchmark: "评测", arena: "对抗", cert: "认证", annotation: "标注",
  };

  return (
    <div>
      <div className="mb-6">
        <h1 className="text-lg font-bold text-[#F0F1F3]">社区管理</h1>
        <p className="text-xs text-[#6B7280] mt-0.5">贡献者与活动动态</p>
      </div>

      {/* Contributors */}
      <div className="mb-8">
        <div className="flex items-center gap-2 mb-4">
          <h2 className="text-sm font-semibold text-[#F0F1F3]">贡献者</h2>
          <span className="text-[10px] text-[#6B7280]">{(contribList ?? []).length} 人</span>
        </div>
        {cLoading ? (
          <div className="text-center py-8 text-xs text-[#4B5563]">加载中...</div>
        ) : (
          <div className="bg-[#111827] border border-[#1f2937] rounded-xl overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead><tr className="bg-[#1a2236]">
                  <th className="px-3 py-2.5 text-left text-[10px] font-semibold text-[#6B7280]">排名</th>
                  <th className="px-3 py-2.5 text-left text-[10px] font-semibold text-[#6B7280]">用户</th>
                  <th className="px-3 py-2.5 text-right text-[10px] font-semibold text-[#6B7280]">贡献值</th>
                  <th className="px-3 py-2.5 text-right text-[10px] font-semibold text-[#6B7280]">数据集</th>
                  <th className="px-3 py-2.5 text-right text-[10px] font-semibold text-[#6B7280]">标注</th>
                  <th className="px-3 py-2.5 text-right text-[10px] font-semibold text-[#6B7280]">评测</th>
                </tr></thead>
                <tbody>
                  {(contribList ?? []).map((c: Contributor, i: number) => (
                    <tr key={c.id} className="border-t border-[#1f2937] hover:bg-[#1a2236]/50">
                      <td className="px-3 py-2.5 font-mono text-xs font-bold" style={{ color: i < 3 ? ["#FFD700", "#C0C0C0", "#CD7F32"][i] : "#6B7280" }}>{i + 1}</td>
                      <td className="px-3 py-2.5 flex items-center gap-2">
                        <div className="w-6 h-6 rounded-full bg-gradient-to-br from-[#E5352E] to-[#F59E0B] flex items-center justify-center text-[9px] font-bold text-white">
                          {c.name.charAt(0).toUpperCase()}
                        </div>
                        <span className="text-xs text-[#F0F1F3]">{c.name}</span>
                      </td>
                      <td className="px-3 py-2.5 text-right font-mono text-xs font-bold text-[#8B5CF6]">{(c.reputation ?? 0).toLocaleString()}</td>
                      <td className="px-3 py-2.5 text-right font-mono text-[10px] text-[#9BA3AF]">{c.datasets ?? 0}</td>
                      <td className="px-3 py-2.5 text-right font-mono text-[10px] text-[#9BA3AF]">{(c.annotations ?? 0).toLocaleString()}</td>
                      <td className="px-3 py-2.5 text-right font-mono text-[10px] text-[#9BA3AF]">{c.benchmarks ?? 0}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}
      </div>

      {/* Activities */}
      <div>
        <div className="flex items-center gap-2 mb-4">
          <h2 className="text-sm font-semibold text-[#F0F1F3]">最新动态</h2>
          <span className="text-[10px] text-[#6B7280]">{(activityList ?? []).length} 条</span>
        </div>
        {aLoading ? (
          <div className="text-center py-8 text-xs text-[#4B5563]">加载中...</div>
        ) : (
          <div className="bg-[#111827] border border-[#1f2937] rounded-xl overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead><tr className="bg-[#1a2236]">
                  <th className="px-3 py-2.5 text-left text-[10px] font-semibold text-[#6B7280]">ID</th>
                  <th className="px-3 py-2.5 text-left text-[10px] font-semibold text-[#6B7280]">类型</th>
                  <th className="px-3 py-2.5 text-left text-[10px] font-semibold text-[#6B7280]">用户</th>
                  <th className="px-3 py-2.5 text-left text-[10px] font-semibold text-[#6B7280]">内容</th>
                  <th className="px-3 py-2.5 text-left text-[10px] font-semibold text-[#6B7280]">详情</th>
                </tr></thead>
                <tbody>
                  {(activityList ?? []).map((a: ActivityType) => {
                    const color = typeColors[a.type] ?? "#6B7280";
                    return (
                      <tr key={a.id} className="border-t border-[#1f2937] hover:bg-[#1a2236]/50">
                        <td className="px-3 py-2.5 text-[10px] font-mono text-[#4B5563]">#{a.id}</td>
                        <td className="px-3 py-2.5">
                          <span className="text-[10px] font-medium px-1.5 py-0.5 rounded" style={{ backgroundColor: `${color}15`, color }}>{typeLabels[a.type] ?? a.type}</span>
                        </td>
                        <td className="px-3 py-2.5 text-xs text-[#9BA3AF]">{a.userName}</td>
                        <td className="px-3 py-2.5 text-xs text-[#F0F1F3] max-w-[300px] truncate">{a.title}</td>
                        <td className="px-3 py-2.5 text-[10px] text-[#6B7280] max-w-[200px] truncate">{a.detail}</td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
