import { Outlet, useLocation } from "react-router-dom";
import Navbar from "@/components/layout/Navbar";
import Sidebar from "@/components/layout/Sidebar";

const titles: Record<string, string> = {
  "/dashboard": "Dashboard General",
  "/contagio": "Simulador de Contagio Financiero",
  "/fraude": "Detección de Fraude (Demo)",
  "/paises": "Comparativa por Países",
};

export default function AppLayout() {
  const location = useLocation();
  const title = titles[location.pathname] ?? "FinStability Dashboard";

  return (
    <div className="h-full bg-bg">
      <div className="flex h-full">
        <Sidebar />
        <div className="flex min-w-0 flex-1 flex-col">
          <Navbar title={title} />
          <main className="min-h-0 flex-1 overflow-auto p-4">
            <Outlet />
          </main>
        </div>
      </div>
    </div>
  );
}

