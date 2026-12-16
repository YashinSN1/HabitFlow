import { useNavigate } from "react-router-dom";
import { LayoutDashboard, Settings } from "lucide-react";

function MobileNav({ onOpenSettings }) {
  const navigate = useNavigate();

  return (
    <nav
      aria-label="Mobile navigation"
      className="sm:hidden fixed bottom-3 left-1/2 -translate-x-1/2 z-30 flex items-center gap-1 px-3 py-1.5 rounded-2xl border backdrop-blur-xl"
      style={{
        backgroundColor: "color-mix(in srgb, var(--bg-surface) 92%, transparent)",
        borderColor: "var(--border-subtle)",
        boxShadow: "0 8px 30px rgba(0, 0, 0, 0.35)",
      }}
    >
      <button
        type="button"
        onClick={() => navigate("/app")}
        className="flex flex-col items-center justify-center gap-0.5 px-5 py-1.5 rounded-xl min-w-[84px] min-h-[44px] cursor-pointer"
        style={{
          backgroundColor: "var(--accent-sage-soft)",
          color: "var(--accent-sage)",
        }}
      >
        <LayoutDashboard className="w-4 h-4 shrink-0" />
        <span className="text-[10px] font-medium">Dashboard</span>
      </button>

      <button
        type="button"
        onClick={onOpenSettings}
        aria-label="Open settings"
        className="flex flex-col items-center justify-center gap-0.5 px-5 py-1.5 rounded-xl min-w-[84px] min-h-[44px] cursor-pointer"
        style={{ color: "var(--text-secondary)" }}
      >
        <Settings className="w-4 h-4" />
        <span className="text-[10px] font-medium">Settings</span>
      </button>
    </nav>
  );
}

export default MobileNav;
