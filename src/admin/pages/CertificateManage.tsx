import { trpc } from "../providers/trpc";
import { certificates } from "@db/schema";

type Certificate = typeof certificates.$inferSelect;

const gradeConfig: Record<string, { bg: string; text: string }> = {
  "RCI-3": { bg: "rgba(139,92,246,0.15)", text: "#8B5CF6" },
  "RCI-2": { bg: "rgba(16,185,129,0.15)", text: "#10B981" },
  "RCI-1": { bg: "rgba(59,130,246,0.15)", text: "#3B82F6" },
  "RCI-X": { bg: "rgba(229,53,46,0.15)", text: "#E5352E" },
};

const statusConfig: Record<string, { label: string; color: string }> = {
  active: { label: "有效", color: "#10B981" },
  revoked: { label: "已撤销", color: "#E5352E" },
  expired: { label: "已过期", color: "#6B7280" },
};

export function CertificateManage() {
  const { data: certs, isLoading } = trpc.admin.certificateList.useQuery();

  return (
    <div>
      <div className="mb-6">
        <h1 className="text-lg font-bold text-[#F0F1F3]">认证管理</h1>
        <p className="text-xs text-[#6B7280] mt-0.5">已颁发的安全评测证书列表</p>
      </div>

      {isLoading ? (
        <div className="text-center py-12 text-xs text-[#4B5563]">加载中...</div>
      ) : (
        <div className="bg-[#111827] border border-[#1f2937] rounded-xl overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead><tr className="bg-[#1a2236]">
                <th className="px-3 py-2.5 text-left text-[10px] font-semibold text-[#6B7280]">证书编号</th>
                <th className="px-3 py-2.5 text-left text-[10px] font-semibold text-[#6B7280]">产品</th>
                <th className="px-3 py-2.5 text-left text-[10px] font-semibold text-[#6B7280]">厂商</th>
                <th className="px-3 py-2.5 text-left text-[10px] font-semibold text-[#6B7280]">持有者</th>
                <th className="px-3 py-2.5 text-right text-[10px] font-semibold text-[#6B7280]">综合分</th>
                <th className="px-3 py-2.5 text-center text-[10px] font-semibold text-[#6B7280]">等级</th>
                <th className="px-3 py-2.5 text-center text-[10px] font-semibold text-[#6B7280]">状态</th>
                <th className="px-3 py-2.5 text-left text-[10px] font-semibold text-[#6B7280]">有效期至</th>
              </tr></thead>
              <tbody>
                {(certs ?? []).map((cert: Certificate) => {
                  const g = gradeConfig[cert.grade ?? ""] ?? gradeConfig["RCI-1"];
                  const st = statusConfig[cert.status ?? "active"] ?? statusConfig.active;
                  return (
                    <tr key={cert.id} className="border-t border-[#1f2937] hover:bg-[#1a2236]/50">
                      <td className="px-3 py-2.5 text-[10px] font-mono text-[#F0F1F3]">{cert.certNumber}</td>
                      <td className="px-3 py-2.5 text-xs text-[#F0F1F3]">{cert.robotModel}</td>
                      <td className="px-3 py-2.5 text-[10px] text-[#9BA3AF]">{cert.robotVendor}</td>
                      <td className="px-3 py-2.5 text-[10px] text-[#9BA3AF]">{cert.ownerName}</td>
                      <td className="px-3 py-2.5 text-right font-mono text-xs font-bold text-[#F0F1F3]">{cert.overallScore}</td>
                      <td className="px-3 py-2.5 text-center">
                        <span className="text-[10px] font-bold px-1.5 py-0.5 rounded" style={{ backgroundColor: g.bg, color: g.text }}>{cert.grade}</span>
                      </td>
                      <td className="px-3 py-2.5 text-center">
                        <span className="text-[10px] font-medium" style={{ color: st.color }}>{st.label}</span>
                      </td>
                      <td className="px-3 py-2.5 text-[10px] text-[#9BA3AF]">{cert.validUntil ? new Date(cert.validUntil).toLocaleDateString() : "-"}</td>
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
