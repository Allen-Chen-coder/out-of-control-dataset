import { useState } from "react";
import { trpc } from "../providers/trpc";
import { Shield, Eye, EyeOff } from "lucide-react";

export default function AdminLogin() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [showPw, setShowPw] = useState(false);
  const [error, setError] = useState("");
  const [isLocalMode, setIsLocalMode] = useState(false);

  const loginMutation = trpc.adminAuth.login.useMutation({
    onSuccess: (data) => {
      localStorage.setItem("admin_token", data.token);
      window.location.href = "/admin.html";
    },
    onError: (err) => {
      // 后端不可用时（静态部署），切换到本地模式
      const msg = err.message || "";
      if (msg.includes("DOCTYPE") || msg.includes("JSON") || msg.includes("Network") || !msg) {
        setIsLocalMode(true);
        tryLocalLogin();
      } else {
        setError(err.message || "登录失败");
      }
    },
  });

  function tryLocalLogin() {
    if (username === "admin" && password === "admin111") {
      const token = btoa(`admin:${Date.now()}`);
      localStorage.setItem("admin_token", token);
      window.location.href = "/admin.html";
    } else if (username || password) {
      setError(isLocalMode ? "用户名或密码错误" : "正在尝试本地登录...");
    }
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    if (!username || !password) {
      setError("请输入用户名和密码");
      return;
    }

    // 如果是本地模式，直接本地验证
    if (isLocalMode) {
      tryLocalLogin();
      return;
    }

    // 先尝试后端登录
    loginMutation.mutate({ username, password });
  };

  // 自动切换到本地模式的提示
  const showLocalHint = isLocalMode || loginMutation.isError;

  return (
    <div className="min-h-screen flex items-center justify-center bg-[#0a0e1a]">
      <div className="w-full max-w-sm mx-4">
        <div className="bg-[#111827] border border-[#1f2937] rounded-2xl p-8 shadow-2xl">
          <div className="text-center mb-8">
            <div className="w-14 h-14 rounded-xl bg-[#E5352E]/10 flex items-center justify-center mx-auto mb-4">
              <Shield className="h-7 w-7 text-[#E5352E]" />
            </div>
            <h1 className="text-xl font-bold text-[#F0F1F3]">RoboMoat RRD</h1>
            <p className="text-xs text-[#6B7280] mt-1">管理后台</p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-xs font-medium text-[#9BA3AF] mb-1.5">用户名</label>
              <input
                type="text"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                className="w-full h-10 px-3 bg-[#1a2236] border border-[#2a3447] rounded-lg text-sm text-[#F0F1F3] placeholder-[#4B5563] outline-none focus:border-[#E5352E] transition-all"
                placeholder="admin"
                autoComplete="username"
              />
            </div>

            <div>
              <label className="block text-xs font-medium text-[#9BA3AF] mb-1.5">密码</label>
              <div className="relative">
                <input
                  type={showPw ? "text" : "password"}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full h-10 px-3 pr-10 bg-[#1a2236] border border-[#2a3447] rounded-lg text-sm text-[#F0F1F3] placeholder-[#4B5563] outline-none focus:border-[#E5352E] transition-all"
                  placeholder="admin111"
                  autoComplete="current-password"
                />
                <button
                  type="button"
                  onClick={() => setShowPw(!showPw)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-[#4B5563] hover:text-[#9BA3AF]"
                >
                  {showPw ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                </button>
              </div>
            </div>

            {showLocalHint && (
              <div className="text-[10px] text-[#F59E0B] bg-[#F59E0B]/5 rounded-lg px-3 py-2">
                当前使用本地认证模式（静态部署），输入 admin / admin111 登录
              </div>
            )}

            {error && (
              <p className="text-xs text-[#E5352E] bg-[#E5352E]/5 rounded-lg px-3 py-2">{error}</p>
            )}

            <button
              type="submit"
              disabled={loginMutation.isPending}
              className="w-full h-10 bg-[#E5352E] hover:bg-[#B82A24] disabled:opacity-50 text-white text-sm font-semibold rounded-lg transition-all"
            >
              {loginMutation.isPending ? "登录中..." : "登录"}
            </button>
          </form>

          <p className="text-center text-[10px] text-[#4B5563] mt-6">
            默认账号: admin / 密码: admin111
          </p>
        </div>
      </div>
    </div>
  );
}
