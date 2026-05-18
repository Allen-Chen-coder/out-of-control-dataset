import { Link } from "react-router";
import { trpc } from "../providers/trpc";
import {
  LayoutDashboard,
  Database,
  ClipboardList,
  Trophy,
  Award,
  Users,
  Swords,
  Activity,
} from "lucide-react";

const statCards = [
  { key: "datasets", label: "数据集", icon: Database, color: "#3B82F6" },
  { key: "benchmarks", label: "评测", icon: Trophy, color: "#F59E0B" },
  { key: "certificates", label: "认证", icon: Award, color: "#10B981" },
  { key: "testRequests", label: "企业申请", icon: ClipboardList, color: "#E5352E" },
  { key: "pendingRequests", label: "待处理", icon: ClipboardList, color: "#8B5CF6" },
  { key: "arenaMatches", label: "对战记录", icon: Swords, color: "#06B6D4" },
  { key: "contributors", label: "贡献者", icon: Users, color: "#F97316" },
  { key: "activities", label: "动态", icon: Activity, color: "#14B8A6" },
];

export function Dashboard() {
  const { data: stats, isLoading } = trpc.admin.dashboardStats.useQuery();

  return (
    <div>
      <div className="mb-6">
        <h1 className="text-lg font-bold text-[#F0F1F3]">仪表盘</h1>
        <p className="text-xs text-[#6B7280] mt-0.5">平台运营数据概览</p>
      </div>

      {isLoading ? (
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {Array.from({ length: 8 }).map((_, i) => (
            <div key={i} className="bg-[#111827] border border-[#1f2937] rounded-xl p-4 h-24 animate-pulse" />
          ))}
        </div>
      ) : (
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {statCards.map((card) => {
            const value = stats?.[card.key as keyof typeof stats] ?? 0;
            return (
              <div
                key={card.key}
                className="bg-[#111827] border border-[#1f2937] rounded-xl p-4 hover:border-[#2a3447] transition-all"
              >
                <div className="flex items-center justify-between mb-3">
                  <card.icon className="h-4 w-4" style={{ color: card.color }} />
                  <span className="text-[10px] text-[#4B5563] font-medium">{card.label}</span>
                </div>
                <p className="text-xl font-bold text-[#F0F1F3] font-mono">
                  {typeof value === "number" ? value.toLocaleString() : value}
                </p>
              </div>
            );
          })}
        </div>
      )}

      {/* Quick Links */}
      <div className="mt-8">
        <h2 className="text-sm font-semibold text-[#F0F1F3] mb-4">快捷操作</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {[
            { label: "管理数据集", desc: "查看、搜索和删除数据集", href: "/datasets", color: "#3B82F6" },
            { label: "处理企业申请", desc: "查看和更新企业评测申请状态", href: "/enterprise", color: "#E5352E" },
            { label: "查看排行榜", desc: "管理评测和认证数据", href: "/benchmarks", color: "#F59E0B" },
          ].map((link) => (
            <Link
              key={link.href}
              to={link.href}
              className="bg-[#111827] border border-[#1f2937] rounded-xl p-4 hover:border-[#2a3447] transition-all group"
            >
              <div className="flex items-center gap-3">
                <div
                  className="w-8 h-8 rounded-lg flex items-center justify-center"
                  style={{ backgroundColor: `${link.color}15` }}
                >
                  <LayoutDashboard className="h-4 w-4" style={{ color: link.color }} />
                </div>
                <div>
                  <h3 className="text-xs font-semibold text-[#F0F1F3] group-hover:text-[#E5352E] transition-colors">
                    {link.label}
                  </h3>
                  <p className="text-[10px] text-[#6B7280] mt-0.5">{link.desc}</p>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
