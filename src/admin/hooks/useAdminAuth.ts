import { trpc } from "../providers/trpc";
import { useCallback, useMemo, useState, useEffect } from "react";

// 本地认证模式（用于静态部署，无后端）
function localLogin(username: string, password: string): { token: string; username: string } | null {
  if (username === "admin" && password === "admin111") {
    const token = btoa(`admin:${Date.now()}`);
    localStorage.setItem("admin_token", token);
    return { token, username: "admin" };
  }
  return null;
}

function localLogout() {
  localStorage.removeItem("admin_token");
  window.location.reload();
}

function getLocalAdmin() {
  const token = localStorage.getItem("admin_token");
  if (token) {
    return { username: "admin", role: "admin" };
  }
  return null;
}

export function useAdminAuth() {
  const utils = trpc.useUtils();
  const [localMode, setLocalMode] = useState(false);

  // 检测是否使用本地模式（后端不可用）
  useEffect(() => {
    const token = localStorage.getItem("admin_token");
    // 如果已经有本地token，直接使用本地模式
    if (token && token.startsWith("YWRtaW4")) {
      setLocalMode(true);
    }
  }, []);

  const {
    data: serverAdmin,
    isLoading: serverLoading,
    error: serverError,
  } = trpc.adminAuth.me.useQuery(undefined, {
    staleTime: 1000 * 60 * 5,
    retry: false,
    enabled: !localMode,
  });

  // 如果后端请求失败（静态部署），切换到本地模式
  useEffect(() => {
    if (serverError) {
      setLocalMode(true);
    }
  }, [serverError]);

  const isLoading = localMode ? false : serverLoading;
  const admin = localMode ? getLocalAdmin() : (serverAdmin ?? null);
  const isAuthenticated = !!admin;

  const logout = useCallback(() => {
    localLogout();
  }, []);

  return useMemo(
    () => ({
      admin,
      isAuthenticated,
      isLoading,
      logout,
      localMode,
      localLogin,
      refresh: utils.adminAuth.me.invalidate,
    }),
    [admin, isAuthenticated, isLoading, logout, localMode, utils],
  );
}
