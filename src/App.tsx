import { Routes, Route } from "react-router";
import { AdminTRPCProvider } from "./admin/providers/trpc";
import AdminApp from "./admin/App";
import { Navbar } from "./components/Navbar";
import { Footer } from "./components/Footer";
import { AdminGuard } from "./components/AdminGuard";
import { HomePage } from "./pages/HomePage";
import { DatasetsPage } from "./pages/DatasetsPage";
import { LeaderboardPage } from "./pages/LeaderboardPage";
import { ArenaPage } from "./pages/ArenaPage";
import { CertificationPage } from "./pages/CertificationPage";
import { CommunityPage } from "./pages/CommunityPage";
import { EnterprisePage } from "./pages/EnterprisePage";
import { TestPage } from "./pages/TestPage";
import { SdkPage } from "./pages/SdkPage";
import { ApiDocsPage } from "./pages/ApiDocsPage";
import { EdgeCasesPage } from "./pages/EdgeCasesPage";
import { OnlineTestPage } from "./pages/OnlineTestPage";
import LoginPage from "./pages/Login";
import NotFoundPage from "./pages/NotFound";

function AdminRoute() {
  return (
    <AdminTRPCProvider>
      <AdminApp />
    </AdminTRPCProvider>
  );
}

function MainApp() {
  return (
    <div className="min-h-screen flex flex-col bg-[#08090A]">
      <Navbar />
      <main className="flex-1 pt-14">
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/datasets" element={<AdminGuard><DatasetsPage /></AdminGuard>} />
          <Route path="/leaderboard" element={<LeaderboardPage />} />
          <Route path="/arena" element={<ArenaPage />} />
          <Route path="/certification" element={<CertificationPage />} />
          <Route path="/community" element={<CommunityPage />} />
          <Route path="/enterprise" element={<EnterprisePage />} />
          <Route path="/test" element={<TestPage />} />
          <Route path="/online-test" element={<OnlineTestPage />} />
          <Route path="/sdk" element={<SdkPage />} />
          <Route path="/api-docs" element={<ApiDocsPage />} />
          <Route path="/edge-cases" element={<EdgeCasesPage />} />
          <Route path="/login" element={<LoginPage />} />
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </main>
      <Footer />
    </div>
  );
}

export default function App() {
  return (
    <Routes>
      <Route path="/admin/*" element={<AdminRoute />} />
      <Route path="*" element={<MainApp />} />
    </Routes>
  );
}
