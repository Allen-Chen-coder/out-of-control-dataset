import { trpc } from "../providers/trpc";
import {
  CheckCircle2,
  Clock,
  FlaskConical,
  XCircle,
} from "lucide-react";
import { testRequests } from "@db/schema";

type TestRequest = typeof testRequests.$inferSelect;

const statusConfig: Record<string, { label: string; color: string; bg: string; icon: typeof Clock }> = {
  pending: { label: "待处理", color: "#F59E0B", bg: "rgba(245,158,11,0.15)", icon: Clock },
  approved: { label: "已批准", color: "#3B82F6", bg: "rgba(59,130,246,0.15)", icon: CheckCircle2 },
  testing: { label: "测试中", color: "#8B5CF6", bg: "rgba(139,92,246,0.15)", icon: FlaskConical },
  completed: { label: "已完成", color: "#10B981", bg: "rgba(16,185,129,0.15)", icon: CheckCircle2 },
  rejected: { label: "已拒绝", color: "#6B7280", bg: "rgba(107,114,128,0.15)", icon: XCircle },
};

const robotTypeLabels: Record<string, string> = {
  humanoid: "人形", quadruped: "四足", manipulator: "机械臂", agv: "AGV", drone: "无人机",
};

export function EnterpriseManage() {
  const utils = trpc.useUtils();
  const { data: requests, isLoading } = trpc.admin.enterpriseList.useQuery();
  const { data: stats } = trpc.admin.enterpriseStats.useQuery();

  const updateMutation = trpc.admin.enterpriseUpdateStatus.useMutation({
    onSuccess: () => {
      utils.admin.enterpriseList.invalidate();
      utils.admin.enterpriseStats.invalidate();
    },
  });

  const statusOrder = ["pending", "approved", "testing", "completed", "rejected"] as const;

  return (
    <div>
      <div className="mb-6">
        <h1 className="text-lg font-bold text-[#F0F1F3]">企业评测申请</h1>
        <p className="text-xs text-[#6B7280] mt-0.5">
          共 {stats?.total ?? 0} 条申请 | 待处理 {stats?.pending ?? 0} | 测试中 {stats?.testing ?? 0} | 已完成 {stats?.completed ?? 0}
        </p>
      </div>

      <div className="grid grid-cols-5 gap-2 mb-6">
        {statusOrder.map((s) => {
          const cfg = statusConfig[s];
          const count = (stats as any)?.[s] ?? 0;
          return (
            <div key={s} className="bg-[#111827] border border-[#1f2937] rounded-lg p-3 text-center">
              <cfg.icon className="h-4 w-4 mx-auto mb-1" style={{ color: cfg.color }} />
              <p className="text-lg font-bold text-[#F0F1F3] font-mono">{count}</p>
              <p className="text-[10px] text-[#6B7280]">{cfg.label}</p>
            </div>
          );
        })}
      </div>

      {isLoading ? (
        <div className="text-center py-12 text-xs text-[#4B5563]">加载中...</div>
      ) : (
        <div className="bg-[#111827] border border-[#1f2937] rounded-xl overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead><tr className="bg-[#1a2236]">
                <th className="px-3 py-2.5 text-left text-[10px] font-semibold text-[#6B7280]">ID</th>
                <th className="px-3 py-2.5 text-left text-[10px] font-semibold text-[#6B7280]">公司</th>
                <th className="px-3 py-2.5 text-left text-[10px] font-semibold text-[#6B7280]">联系人</th>
                <th className="px-3 py-2.5 text-left text-[10px] font-semibold text-[#6B7280]">产品型号</th>
                <th className="px-3 py-2.5 text-center text-[10px] font-semibold text-[#6B7280]">类型</th>
                <th className="px-3 py-2.5 text-center text-[10px] font-semibold text-[#6B7280]">状态</th>
                <th className="px-3 py-2.5 text-left text-[10px] font-semibold text-[#6B7280]">操作</th>
              </tr></thead>
              <tbody>
                {(requests ?? []).map((req: TestRequest) => {
                  const cfg = statusConfig[req.status ?? "pending"];
                  return (
                    <tr key={req.id} className="border-t border-[#1f2937] hover:bg-[#1a2236]/50">
                      <td className="px-3 py-2.5 text-[10px] font-mono text-[#4B5563]">#{req.id}</td>
                      <td className="px-3 py-2.5 text-xs text-[#F0F1F3]">{req.companyName}</td>
                      <td className="px-3 py-2.5">
                        <p className="text-xs text-[#F0F1F3]">{req.contactName}</p>
                        <p className="text-[10px] text-[#4B5563]">{req.contactEmail}</p>
                      </td>
                      <td className="px-3 py-2.5 text-xs text-[#9BA3AF]">{req.robotModel}</td>
                      <td className="px-3 py-2.5 text-center">
                        <span className="text-[10px] text-[#9BA3AF]">{robotTypeLabels[req.robotType ?? ""] ?? req.robotType}</span>
                      </td>
                      <td className="px-3 py-2.5 text-center">
                        <span className="text-[10px] font-bold px-2 py-0.5 rounded inline-flex items-center gap-1" style={{ backgroundColor: cfg.bg, color: cfg.color }}>
                          <cfg.icon className="h-3 w-3" />{cfg.label}
                        </span>
                      </td>
                      <td className="px-3 py-2.5">
                        <select
                          value={(req.status as string) ?? ""}
                          onChange={(e) => {
                            if (!e.target.value) return;
                            updateMutation.mutate({ id: req.id, status: e.target.value as any });
                          }}
                          className="h-7 px-2 bg-[#1a2236] border border-[#2a3447] rounded text-[10px] text-[#F0F1F3] outline-none focus:border-[#E5352E] cursor-pointer"
                        >
                          <option value="">选择状态</option>
                          <option value="pending">待处理</option>
                          <option value="approved">已批准</option>
                          <option value="testing">测试中</option>
                          <option value="completed">已完成</option>
                          <option value="rejected">已拒绝</option>
                        </select>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
          {(requests ?? []).length === 0 && <div className="text-center py-8 text-xs text-[#4B5563]">暂无申请</div>}
        </div>
      )}
    </div>
  );
}
