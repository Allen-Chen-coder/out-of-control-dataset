import { Link, useLocation } from "react-router";
import { useState } from "react";
import { useAdminAuth } from "../hooks/useAdminAuth";
import {
  LayoutDashboard,
  Database,
  ClipboardList,
  Trophy,
  Award,
  Users,
  LogOut,
  Menu,
  X,
  Hexagon,
} from "lucide-react";

const navItems = [
  { label: "仪表盘", href: "/", icon: LayoutDashboard },
  { label: "数据集管理", href: "/datasets", icon: Database },
  { label: "企业申请", href: "/enterprise", icon: ClipboardList },
  { label: "评测管理", href: "/benchmarks", icon: Trophy },
  { label: "认证管理", href: "/certificates", icon: Award },
  { label: "社区管理", href: "/community", icon: Users },
];

export function AdminLayout({ children }: { children: React.ReactNode }) {
  const location = useLocation();
  const { admin, logout } = useAdminAuth();
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <div className="min-h-screen bg-[#0a0e1a] flex">
      {/* Sidebar - Desktop */}
      <aside className="hidden lg:flex w-56 flex-col border-r border-[#1f2937] bg-[#111827] fixed h-full">
        <div className="h-14 flex items-center gap-2 px-4 border-b border-[#1f2937]">
          <Hexagon className="h-5 w-5 text-[#E5352E]" strokeWidth={2.5} />
          <span className="text-sm font-bold text-[#F0F1F3]">
            RoboMoat <span className="text-[#E5352E]">Admin</span>
          </span>
        </div>

        <nav className="flex-1 py-3 px-2 space-y-0.5">
          {navItems.map((item) => {
            const isActive = location.pathname === item.href || (item.href !== "/admin" && location.pathname.startsWith(item.href));
            return (
              <Link
                key={item.href}
                to={item.href}
                className={`flex items-center gap-2.5 px-3 py-2 text-xs font-medium rounded-lg transition-all ${
                  isActive
                    ? "bg-[#E5352E]/10 text-[#E5352E]"
                    : "text-[#9BA3AF] hover:text-[#F0F1F3] hover:bg-[#1f2937]"
                }`}
              >
                <item.icon className="h-4 w-4" />
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="p-3 border-t border-[#1f2937]">
          <div className="flex items-center justify-between mb-2">
            <div className="flex items-center gap-2">
              <div className="w-7 h-7 rounded-full bg-[#E5352E]/15 flex items-center justify-center">
                <span className="text-[10px] font-bold text-[#E5352E]">
                  {admin?.username?.charAt(0).toUpperCase() ?? "A"}
                </span>
              </div>
              <span className="text-xs text-[#F0F1F3] font-medium">
                {admin?.username ?? "admin"}
              </span>
            </div>
          </div>
          <button
            onClick={logout}
            className="flex items-center gap-2 w-full px-3 py-2 text-xs text-[#9BA3AF] hover:text-[#E5352E] hover:bg-[#E5352E]/5 rounded-lg transition-all"
          >
            <LogOut className="h-3.5 w-3.5" />
            退出登录
          </button>
        </div>
      </aside>

      {/* Mobile Header */}
      <div className="lg:hidden fixed top-0 left-0 right-0 z-50 h-14 bg-[#111827] border-b border-[#1f2937] flex items-center justify-between px-4">
        <div className="flex items-center gap-2">
          <Hexagon className="h-5 w-5 text-[#E5352E]" strokeWidth={2.5} />
          <span className="text-sm font-bold text-[#F0F1F3]">
            RoboMoat <span className="text-[#E5352E]">Admin</span>
          </span>
        </div>
        <button onClick={() => setMobileOpen(!mobileOpen)} className="text-[#9BA3AF]">
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {/* Mobile Menu */}
      {mobileOpen && (
        <div className="lg:hidden fixed inset-0 z-40 bg-[#0a0e1a] pt-14">
          <nav className="p-4 space-y-1">
            {navItems.map((item) => {
              const isActive = location.pathname === item.href || (item.href !== "/admin" && location.pathname.startsWith(item.href));
              return (
                <Link
                  key={item.href}
                  to={item.href}
                  onClick={() => setMobileOpen(false)}
                  className={`flex items-center gap-2.5 px-3 py-2.5 text-sm font-medium rounded-lg transition-all ${
                    isActive
                      ? "bg-[#E5352E]/10 text-[#E5352E]"
                      : "text-[#9BA3AF] hover:text-[#F0F1F3]"
                  }`}
                >
                  <item.icon className="h-4 w-4" />
                  {item.label}
                </Link>
              );
            })}
            <button
              onClick={() => { logout(); setMobileOpen(false); }}
              className="flex items-center gap-2.5 px-3 py-2.5 text-sm text-[#9BA3AF] hover:text-[#E5352E] w-full"
            >
              <LogOut className="h-4 w-4" />
              退出登录
            </button>
          </nav>
        </div>
      )}

      {/* Main Content */}
      <main className="flex-1 lg:ml-56 pt-14 lg:pt-0">
        <div className="p-4 lg:p-6 max-w-6xl">
          {children}
        </div>
      </main>
    </div>
  );
}
