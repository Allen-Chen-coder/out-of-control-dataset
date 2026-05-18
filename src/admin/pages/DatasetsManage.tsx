import { useState } from "react";
import { trpc } from "../providers/trpc";
import { Search, Trash2 } from "lucide-react";
import { datasets } from "@db/schema";

type Dataset = typeof datasets.$inferSelect;

const severityConfig: Record<string, { bg: string; text: string }> = {
  L1: { bg: "rgba(59,130,246,0.15)", text: "#3B82F6" },
  L2: { bg: "rgba(16,185,129,0.15)", text: "#10B981" },
  L3: { bg: "rgba(245,158,11,0.15)", text: "#F59E0B" },
  L4: { bg: "rgba(229,53,46,0.15)", text: "#E5352E" },
};

const runawayTypeLabels: Record<string, string> = {
  speed: "速度异常", trajectory: "轨迹偏离", collision: "碰撞",
  command: "指令响应", perception: "感知欺骗", jailbreak: "越狱逃逸",
  posture: "姿态失衡", environment: "环境适应",
};

export function DatasetsManage() {
  const [search, setSearch] = useState("");
  const [severity, setSeverity] = useState("all");
  const utils = trpc.useUtils();

  const { data: dsList, isLoading } = trpc.admin.datasetList.useQuery(
    search || severity !== "all" ? { search, severity } : undefined
  );
  const { data: stats } = trpc.admin.datasetStats.useQuery();

  const deleteMutation = trpc.admin.datasetDelete.useMutation({
    onSuccess: () => {
      utils.admin.datasetList.invalidate();
      utils.admin.datasetStats.invalidate();
    },
  });

  return (
    <div>
      <div className="mb-6">
        <h1 className="text-lg font-bold text-[#F0F1F3]">数据集管理</h1>
        <p className="text-xs text-[#6B7280] mt-0.5">
          共 {stats?.total ?? 0} 个数据集 | {stats?.totalRecords ?? 0} 条记录 | {stats?.totalDownloads ?? 0} 次下载
        </p>
      </div>

      <div className="flex flex-col sm:flex-row gap-3 mb-4">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-[#4B5563]" />
          <input type="text" placeholder="搜索数据集..." value={search} onChange={(e) => setSearch(e.target.value)}
            className="w-full h-9 pl-9 pr-3 bg-[#111827] border border-[#1f2937] rounded-lg text-xs text-[#F0F1F3] placeholder-[#4B5563] outline-none focus:border-[#E5352E]" />
        </div>
        <div className="flex gap-1.5">
          {["all", "L1", "L2", "L3", "L4"].map((s) => (
            <button key={s} onClick={() => setSeverity(s)}
              className={`px-2.5 py-1.5 text-[10px] font-medium rounded-lg transition-all ${severity === s ? "bg-[#E5352E]/10 text-[#E5352E] border border-[#E5352E]/30" : "text-[#6B7280] bg-[#111827] border border-[#1f2937]"}`}>
              {s === "all" ? "全部" : s}
            </button>
          ))}
        </div>
      </div>

      {isLoading ? (
        <div className="text-center py-12 text-xs text-[#4B5563]">加载中...</div>
      ) : (
        <div className="bg-[#111827] border border-[#1f2937] rounded-xl overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead><tr className="bg-[#1a2236]">
                <th className="px-3 py-2.5 text-left text-[10px] font-semibold text-[#6B7280]">ID</th>
                <th className="px-3 py-2.5 text-left text-[10px] font-semibold text-[#6B7280]">名称</th>
                <th className="px-3 py-2.5 text-left text-[10px] font-semibold text-[#6B7280]">型号</th>
                <th className="px-3 py-2.5 text-center text-[10px] font-semibold text-[#6B7280]">等级</th>
                <th className="px-3 py-2.5 text-left text-[10px] font-semibold text-[#6B7280]">类型</th>
                <th className="px-3 py-2.5 text-right text-[10px] font-semibold text-[#6B7280]">记录</th>
                <th className="px-3 py-2.5 text-right text-[10px] font-semibold text-[#6B7280]">下载</th>
                <th className="px-3 py-2.5 text-center text-[10px] font-semibold text-[#6B7280]">操作</th>
              </tr></thead>
              <tbody>
                {(dsList ?? []).map((ds: Dataset) => {
                  const sev = severityConfig[ds.severity ?? "L1"];
                  return (
                    <tr key={ds.id} className="border-t border-[#1f2937] hover:bg-[#1a2236]/50">
                      <td className="px-3 py-2.5 text-[10px] font-mono text-[#4B5563]">#{ds.id}</td>
                      <td className="px-3 py-2.5 text-xs text-[#F0F1F3] max-w-[200px] truncate">{ds.name}</td>
                      <td className="px-3 py-2.5 text-[10px] text-[#9BA3AF]">{ds.robotModel}</td>
                      <td className="px-3 py-2.5 text-center">
                        <span className="text-[10px] font-bold px-1.5 py-0.5 rounded" style={{ backgroundColor: sev.bg, color: sev.text }}>{ds.severity}</span>
                      </td>
                      <td className="px-3 py-2.5 text-[10px] text-[#9BA3AF]">{runawayTypeLabels[ds.runawayType ?? ""] ?? ds.runawayType}</td>
                      <td className="px-3 py-2.5 text-right text-[10px] font-mono text-[#9BA3AF]">{(ds.recordCount ?? 0).toLocaleString()}</td>
                      <td className="px-3 py-2.5 text-right text-[10px] font-mono text-[#9BA3AF]">{(ds.downloads ?? 0).toLocaleString()}</td>
                      <td className="px-3 py-2.5 text-center">
                        <button onClick={() => { if (confirm("确定删除此数据集？")) deleteMutation.mutate({ id: ds.id }); }}
                          className="p-1 text-[#4B5563] hover:text-[#E5352E] transition-colors"><Trash2 className="h-3.5 w-3.5" /></button>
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
