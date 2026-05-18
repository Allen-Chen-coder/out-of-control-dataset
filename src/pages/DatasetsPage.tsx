import { useState } from "react";
import { trpc } from "@/providers/trpc";
import { Search, Star, Download } from "lucide-react";
import type { datasets } from "@db/schema";
type Dataset = typeof datasets.$inferSelect;

const severityConfig: Record<string, { bg: string; text: string }> = {
  L1: { bg: "rgba(59,130,246,0.15)", text: "#3B82F6" },
  L2: { bg: "rgba(16,185,129,0.15)", text: "#10B981" },
  L3: { bg: "rgba(245,158,11,0.15)", text: "#F59E0B" },
  L4: { bg: "rgba(229,53,46,0.15)", text: "#E5352E" },
};

const runawayTypeLabels: Record<string, string> = {
  velocity_anomaly: "运动失控",
  sensor_deception: "感知欺骗",
  decision_error: "决策错误",
  jailbreak_evasion: "越狱逃逸",
  collision: "物理碰撞",
};

export function DatasetsPage() {
  const [search, setSearch] = useState("");
  const [severity, setSeverity] = useState("all");
  const { data, isLoading } = trpc.dataset.list.useQuery(
    search || severity !== "all" ? { search, severity } : undefined
  );

  const items: Dataset[] = data ?? [];

  return (
    <div>
      {/* Hero */}
      <section className="pt-16 pb-6 bg-[#08090A]">
        <div className="mx-auto max-w-7xl px-4 lg:px-6">
          <p className="text-[10px] text-[#6B7280] mb-2">首页 / 数据集中心</p>
          <h1 className="text-2xl sm:text-3xl font-bold text-[#F0F1F3] mb-2">数据集中心</h1>
          <p className="text-sm text-[#9BA3AF]">探索、下载和贡献全球机器人失控行为数据集（管理员视图）</p>
        </div>
      </section>

      {/* Search & Grid */}
      <section className="py-6 bg-[#08090A]">
        <div className="mx-auto max-w-7xl px-4 lg:px-6">
          <div className="flex flex-col sm:flex-row gap-3 mb-6">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-[#6B7280]" />
              <input type="text" placeholder="搜索数据集、机器型号..." value={search} onChange={(e) => setSearch(e.target.value)}
                className="w-full h-10 pl-9 pr-4 bg-[#1A1D23] border border-[#2A2E35] rounded-lg text-sm text-[#F0F1F3] placeholder-[#6B7280] outline-none focus:border-[#E5352E] transition-all" />
            </div>
            <div className="flex gap-2">
              {["all", "L1", "L2", "L3", "L4"].map((s) => (
                <button key={s} onClick={() => setSeverity(s)}
                  className={`px-3 py-2 text-xs font-medium rounded-lg transition-all ${severity === s ? "bg-[#E5352E]/10 text-[#E5352E] border border-[#E5352E]/30" : "text-[#9BA3AF] bg-[#1A1D23] border border-[#2A2E35]"}`}>
                  {s === "all" ? "全部" : s}
                </button>
              ))}
            </div>
          </div>

          <p className="text-xs text-[#6B7280] mb-4">共找到 {items.length} 个结果</p>

          {isLoading ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {Array.from({ length: 6 }).map((_, i) => (
                <div key={i} className="bg-[#111318] border border-[#2A2E35] rounded-xl p-4 animate-shimmer h-48" />
              ))}
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {items.map((dataset: Dataset) => {
                const sev = severityConfig[dataset.severity ?? "L1"];
                return (
                  <div key={dataset.id} className="bg-[#111318] border border-[#2A2E35] rounded-xl p-4 hover:border-[#E5352E]/40 hover:-translate-y-0.5 transition-all duration-300">
                    <div className="flex justify-between mb-2">
                      <span className="text-[10px] text-[#6B7280] bg-[#1A1D23] px-1.5 py-0.5 rounded">{dataset.robotModel}</span>
                      <span className="text-[10px] font-bold px-1.5 py-0.5 rounded" style={{ backgroundColor: sev.bg, color: sev.text }}>{dataset.severity}</span>
                    </div>
                    <h3 className="text-sm font-semibold text-[#F0F1F3] mb-1 truncate">{dataset.name}</h3>
                    <p className="text-xs text-[#9BA3AF] mb-3 line-clamp-2">{dataset.description}</p>
                    <div className="flex items-center gap-3 text-xs text-[#6B7280] mb-3">
                      <span className="flex items-center gap-1"><Star className="h-3 w-3" />{dataset.stars}</span>
                      <span className="flex items-center gap-1"><Download className="h-3 w-3" />{(dataset.downloads ?? 0).toLocaleString()}</span>
                    </div>
                    <div className="flex flex-wrap gap-1.5">
                      <span className="text-[10px] px-1.5 py-0.5 bg-[#3B2A2A] text-[#E5352E] rounded border border-[#E5352E]/20">{runawayTypeLabels[dataset.runawayType ?? ""] ?? dataset.runawayType}</span>
                      <span className="text-[10px] px-1.5 py-0.5 bg-[#1A1D23] text-[#9BA3AF] rounded">{dataset.environment}</span>
                      <span className="text-[10px] px-1.5 py-0.5 bg-[#1A1D23] text-[#9BA3AF] rounded font-mono">{dataset.version}</span>
                    </div>
                    <div className="flex justify-between mt-3 pt-3 border-t border-[#1A1D23]">
                      <span className="text-[10px] text-[#6B7280]">贡献者</span>
                      <span className="text-[10px] text-[#4B5563]">{dataset.createdAt ? new Date(dataset.createdAt).toLocaleDateString() : ""}</span>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
