import { NavLink } from "react-router-dom";
import { Globe2, LayoutDashboard, Network, ShieldAlert } from "lucide-react";
import { cn } from "@/lib/utils";
import { useUiStore } from "@/stores/uiStore";

const nav = [
  { to: "/dashboard", label: "Dashboard", icon: LayoutDashboard },
  { to: "/contagio", label: "Contagio", icon: Network },
  { to: "/fraude", label: "Fraude (demo)", icon: ShieldAlert },
  { to: "/paises", label: "Países", icon: Globe2 },
];

export default function Sidebar() {
  const sidebarOpen = useUiStore((s) => s.sidebarOpen);

  return (
    <aside
      className={cn(
        "h-full border-r border-border/10 bg-panel/50 backdrop-blur",
        "transition-[width] duration-200",
        sidebarOpen ? "w-64" : "w-[72px]"
      )}
    >
      <div className="flex h-14 items-center gap-3 border-b border-border/10 px-4">
        <div className="h-9 w-9 rounded-lg bg-accent/15 ring-1 ring-accent/20 shadow-glow" />
        <div className={cn("min-w-0", sidebarOpen ? "block" : "hidden")}>
          <div className="truncate text-sm font-semibold">FinStability</div>
          <div className="truncate text-[11px] text-textMuted">Dashboard</div>
        </div>
      </div>

      <nav className="p-2">
        {nav.map(({ to, label, icon: Icon }) => (
          <NavLink
            key={to}
            to={to}
            className={({ isActive }) =>
              cn(
                "flex items-center gap-3 rounded-lg px-3 py-2 text-sm",
                "text-textMuted hover:bg-panel2/60 hover:text-text",
                isActive && "bg-accent/10 text-text ring-1 ring-accent/20",
                !sidebarOpen && "justify-center px-2"
              )
            }
          >
            <Icon className="h-[18px] w-[18px]" />
            <span className={cn("truncate", sidebarOpen ? "block" : "hidden")}>{label}</span>
          </NavLink>
        ))}
      </nav>

      <div className="mt-auto p-3">
        <div
          className={cn(
            "rounded-xl border border-border/10 bg-panel2/40 p-3 text-[11px] text-textMuted",
            sidebarOpen ? "block" : "hidden"
          )}
        >
          Datos simulados. El MVP corre 100% en el navegador.
        </div>
      </div>
    </aside>
  );
}

