import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter, HashRouter } from "react-router";
import "./index.css";
import { TRPCProvider } from "@/providers/trpc";
import { AdminTRPCProvider } from "./admin/providers/trpc";
import AdminApp from "./admin/App";
import App from "./App";

// Admin mode: loaded via /admin.html which sets window.__IS_ADMIN__
const isAdminMode = (window as any).__IS_ADMIN__ === true;

const root = createRoot(document.getElementById("root")!);

if (isAdminMode) {
  root.render(
    <StrictMode>
      <HashRouter>
        <AdminTRPCProvider>
          <AdminApp />
        </AdminTRPCProvider>
      </HashRouter>
    </StrictMode>
  );
} else {
  root.render(
    <StrictMode>
      <BrowserRouter>
        <TRPCProvider>
          <App />
        </TRPCProvider>
      </BrowserRouter>
    </StrictMode>
  );
}
