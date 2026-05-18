import { Routes, Route, Navigate } from "react-router";
import { useAdminAuth } from "./hooks/useAdminAuth";
import { AdminLayout } from "./components/AdminLayout";
import AdminLogin from "./pages/Login";
import { Dashboard } from "./pages/Dashboard";
import { DatasetsManage } from "./pages/DatasetsManage";
import { EnterpriseManage } from "./pages/EnterpriseManage";
import { BenchmarkManage } from "./pages/BenchmarkManage";
import { CertificateManage } from "./pages/CertificateManage";
import { CommunityManage } from "./pages/CommunityManage";

export default function AdminApp() {
  const { isAuthenticated, isLoading } = useAdminAuth();

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[#0a0e1a]">
        <div className="text-center">
          <div className="w-8 h-8 border-2 border-[#E5352E] border-t-transparent rounded-full animate-spin mx-auto mb-3" />
          <p className="text-xs text-[#9BA3AF]">加载中...</p>
        </div>
      </div>
    );
  }

  if (!isAuthenticated) {
    return <AdminLogin />;
  }

  return (
    <AdminLayout>
      <Routes>
        <Route path="/" element={<Dashboard />} />
        <Route path="/datasets" element={<DatasetsManage />} />
        <Route path="/enterprise" element={<EnterpriseManage />} />
        <Route path="/benchmarks" element={<BenchmarkManage />} />
        <Route path="/certificates" element={<CertificateManage />} />
        <Route path="/community" element={<CommunityManage />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </AdminLayout>
  );
}
