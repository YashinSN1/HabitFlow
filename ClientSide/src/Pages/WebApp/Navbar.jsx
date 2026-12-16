import { Link } from "react-router-dom";
import { LayoutDashboard, Settings } from "lucide-react";

function ProductNavbar({ onOpenSettings }) {
  return (
    <header
      className="sticky top-0 z-20 border-b backdrop-blur-md"
      style={{
        backgroundColor: "color-mix(in srgb, var(--bg-canvas) 86%, transparent)",
        borderColor: "var(--border-subtle)",
      }}
    >
      <div className="max-w-3xl mx-auto px-4 h-14 sm:h-16 flex items-center justify-between gap-3">
        <Link to="/app" className="flex items-center gap-2.5">
          <span
            className="w-2.5 h-2.5 rounded-full"
            style={{ backgroundColor: "var(--accent-sage)" }}
          />
          <span className="font-semibold tracking-tight text-base">HabitFlow</span>
        </Link>

        <nav aria-label="Primary" className="hidden sm:flex items-center gap-1">
          <Link
            to="/app"
            className="flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-sm font-medium min-h-[40px]"
            style={{
              backgroundColor: "var(--accent-sage-soft)",
              color: "var(--accent-sage)",
            }}
          >
            <LayoutDashboard className="w-4 h-4 shrink-0" />
            <span>Dashboard</span>
          </Link>
        </nav>

        <button
          type="button"
          onClick={onOpenSettings}
          aria-label="Open settings"
          className="hidden sm:flex items-center justify-center w-10 h-10 rounded-xl border cursor-pointer"
          style={{ borderColor: "var(--border-subtle)", color: "var(--text-secondary)" }}
        >
          <Settings className="w-4 h-4" />
        </button>
      </div>
    </header>
  );
}

export default ProductNavbar;
