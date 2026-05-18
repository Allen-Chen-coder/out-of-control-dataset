import { type ReactNode } from "react";
import { Link } from "react-router";
import { useAuth } from "@/hooks/useAuth";
import { ShieldAlert, LogIn } from "lucide-react";

export function AdminGuard({ children }: { children: ReactNode }) {
  const { user, isLoading } = useAuth();

  if (isLoading) {
    return (
      <div className="min-h-[60vh] flex items-center justify-center">
        <div className="text-center">
          <div className="w-8 h-8 border-2 border-[#E5352E] border-t-transparent rounded-full animate-spin mx-auto mb-3" />
          <p className="text-sm text-[#9BA3AF]">加载中...</p>
        </div>
      </div>
    );
  }

  // Not logged in
  if (!user) {
    return (
      <div className="min-h-[60vh] flex items-center justify-center px-4">
        <div className="bg-[#111318] border border-[#2A2E35] rounded-xl p-8 max-w-sm w-full text-center">
          <div className="w-14 h-14 rounded-full bg-[#E5352E]/10 flex items-center justify-center mx-auto mb-4">
            <LogIn className="h-7 w-7 text-[#E5352E]" />
          </div>
          <h2 className="text-lg font-semibold text-[#F0F1F3] mb-2">
            需要登录
          </h2>
          <p className="text-sm text-[#9BA3AF] mb-6">
            数据集中心仅对管理员开放，请先登录。
          </p>
          <Link
            to="/login"
            className="inline-flex items-center gap-2 px-5 py-2.5 bg-[#E5352E] hover:bg-[#B82A24] text-white text-sm font-semibold rounded-lg transition-all"
          >
            前往登录 <LogIn className="h-4 w-4" />
          </Link>
        </div>
      </div>
    );
  }

  // Logged in but not admin
  if (user.role !== "admin") {
    return (
      <div className="min-h-[60vh] flex items-center justify-center px-4">
        <div className="bg-[#111318] border border-[#2A2E35] rounded-xl p-8 max-w-sm w-full text-center">
          <div className="w-14 h-14 rounded-full bg-[#F59E0B]/10 flex items-center justify-center mx-auto mb-4">
            <ShieldAlert className="h-7 w-7 text-[#F59E0B]" />
          </div>
          <h2 className="text-lg font-semibold text-[#F0F1F3] mb-2">
            权限不足
          </h2>
          <p className="text-sm text-[#9BA3AF] mb-6">
            数据集中心仅对管理员开放。您当前不是管理员，无法访问此页面。
          </p>
          <Link
            to="/"
            className="inline-flex items-center px-5 py-2.5 border border-[#2A2E35] hover:border-[#6B7280] text-[#F0F1F3] text-sm font-medium rounded-lg transition-all"
          >
            返回首页
          </Link>
        </div>
      </div>
    );
  }

  // Admin - render children
  return <>{children}</>;
}
