import { useState, useEffect } from "react";
import { Link, useLocation } from "react-router";
import { useAuth } from "@/hooks/useAuth";
import {
  Hexagon,
  Menu,
  X,
  Download,
  Code2,
  Trophy,
  Swords,
  Shield,
  Users,
  LogIn,
  LogOut,
  User,
  Layers,
  FlaskConical,
  Bug,
} from "lucide-react";

const navLinks = [
  { label: "SDK", href: "/sdk", icon: Download },
  { label: "API文档", href: "/api-docs", icon: Code2 },
  { label: "边缘场景", href: "/edge-cases", icon: Layers },
  { label: "失控测试", href: "/test", icon: Bug },
  { label: "线上测试", href: "/online-test", icon: FlaskConical },
  { label: "排行榜", href: "/leaderboard", icon: Trophy },
  { label: "竞技场", href: "/arena", icon: Swords },
  { label: "评测基准", href: "/certification", icon: Shield },
  { label: "社区", href: "/community", icon: Users },
];

export function Navbar() {
  const location = useLocation();
  const { user, logout } = useAuth();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
  }, [location.pathname]);

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 h-14 transition-all duration-300 ${
        scrolled
          ? "bg-[#08090A]/95 backdrop-blur-md border-b border-[#1A1D23]"
          : "bg-[#08090A]/80 backdrop-blur-sm border-b border-transparent"
      }`}
    >
      <div className="mx-auto max-w-7xl h-full flex items-center justify-between px-4 lg:px-6">
        {/* Logo */}
        <Link to="/" className="flex items-center gap-2 shrink-0">
          <Hexagon className="h-5 w-5 text-[#E5352E]" strokeWidth={2.5} />
          <span className="text-[13px] font-bold tracking-tight text-[#F0F1F3]">
            RoboMoat <span className="text-[#E5352E]">RRD</span>
          </span>
        </Link>

        {/* Desktop Horizontal Nav - always visible on tablet+ */}
        <div className="flex items-center gap-0.5 md:gap-1 overflow-x-auto scrollbar-hide">
          {navLinks.map((link) => {
            const isActive = location.pathname === link.href || location.pathname.startsWith(link.href + "/");
            return (
              <Link
                key={link.href}
                to={link.href}
                className={`flex items-center gap-0.5 md:gap-1 px-1.5 md:px-2 py-1 text-[9px] md:text-[10px] font-medium rounded-md transition-all whitespace-nowrap ${
                  isActive
                    ? "text-[#E5352E] bg-[#E5352E]/8"
                    : "text-[#9BA3AF] hover:text-[#F0F1F3] hover:bg-[#1A1D23]"
                }`}
              >
                <link.icon className="h-2.5 w-2.5 md:h-3 md:w-3" />
                {link.label}
              </Link>
            );
          })}
        </div>

        {/* Right side - User */}
        <div className="hidden md:flex items-center gap-2 ml-2">
          {user ? (
            <div className="flex items-center gap-2">
              <div className="flex items-center gap-1.5 px-2 py-1 bg-[#1A1D23] rounded-md">
                <User className="h-3 w-3 text-[#6B7280]" />
                <span className="text-[10px] text-[#9BA3AF] max-w-[80px] truncate">{user.name}</span>
              </div>
              <button
                onClick={logout}
                className="flex items-center gap-1 px-2 py-1 text-[10px] text-[#6B7280] hover:text-[#E5352E] transition-colors"
              >
                <LogOut className="h-3 w-3" />
              </button>
            </div>
          ) : (
            <Link
              to="/login"
              className="flex items-center gap-1 px-3 py-1.5 text-[11px] font-medium text-[#9BA3AF] hover:text-[#F0F1F3] border border-[#2A2E35] hover:border-[#6B7280] rounded-md transition-all"
            >
              <LogIn className="h-3 w-3" />
              登录
            </Link>
          )}
        </div>

        {/* Mobile toggle */}
        <button
          className="md:hidden p-2 text-[#9BA3AF]"
          onClick={() => setMobileOpen(!mobileOpen)}
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {/* Mobile Menu */}
      {mobileOpen && (
        <div className="md:hidden absolute top-14 left-0 right-0 bg-[#08090A]/98 backdrop-blur-md border-b border-[#1A1D23] pb-4">
          <div className="flex flex-col px-4 pt-2">
            {navLinks.map((link) => {
              const isActive = location.pathname === link.href || location.pathname.startsWith(link.href + "/");
              return (
                <Link
                  key={link.href}
                  to={link.href}
                  className={`flex items-center gap-2 py-2.5 text-xs font-medium transition-colors ${
                    isActive ? "text-[#E5352E]" : "text-[#9BA3AF]"
                  }`}
                >
                  <link.icon className="h-3.5 w-3.5" />
                  {link.label}
                </Link>
              );
            })}
            <div className="border-t border-[#1A1D23] mt-2 pt-3">
              {user ? (
                <div className="flex items-center justify-between">
                  <span className="text-xs text-[#9BA3AF]">{user.name}</span>
                  <button onClick={logout} className="text-[10px] text-[#6B7280] hover:text-[#E5352E]">退出</button>
                </div>
              ) : (
                <Link to="/login" className="flex items-center gap-2 py-2 text-xs text-[#9BA3AF]">
                  <LogIn className="h-3.5 w-3.5" /> 登录
                </Link>
              )}
            </div>
          </div>
        </div>
      )}
    </nav>
  );
}
