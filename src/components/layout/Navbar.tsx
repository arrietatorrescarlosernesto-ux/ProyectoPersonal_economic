import { Menu, Moon, Sun } from "lucide-react";
import { useTheme } from "@/hooks/useTheme";
import { cn } from "@/lib/utils";
import { useUiStore } from "@/stores/uiStore";

type NavbarProps = {
  title: string;
};

export default function Navbar({ title }: NavbarProps) {
  const { isDark, toggleTheme } = useTheme();
  const toggleSidebar = useUiStore((s) => s.toggleSidebar);

  return (
    <header className="sticky top-0 z-20 border-b border-border/10 bg-panel/70 backdrop-blur">
      <div className="flex h-14 items-center gap-3 px-4">
        <button
          type="button"
          onClick={toggleSidebar}
          className={cn(
            "inline-flex h-9 w-9 items-center justify-center rounded-md border border-border/10",
            "bg-panel2/60 text-text hover:bg-panel2/80"
          )}
          aria-label="Alternar menú"
        >
          <Menu className="h-4 w-4" />
        </button>

        <div className="min-w-0 flex-1">
          <div className="truncate text-sm font-semibold text-text">{title}</div>
          <div className="truncate text-[11px] text-textMuted">
            Transformación digital y estabilidad financiera global
          </div>
        </div>

        <button
          type="button"
          onClick={toggleTheme}
          className={cn(
            "inline-flex h-9 w-9 items-center justify-center rounded-md border border-border/10",
            "bg-panel2/60 text-text hover:bg-panel2/80"
          )}
          aria-label="Cambiar tema"
        >
          {isDark ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
        </button>
      </div>
    </header>
  );
}

