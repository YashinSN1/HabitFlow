import { useEffect, useRef } from "react";
import { Database, LogOut, Moon, Sun, Trash2, X } from "lucide-react";

function SettingsDrawer({
  open,
  onClose,
  theme,
  toggleTheme,
  demoMode,
  onLoadDemo,
  onExitDemo,
  onLogout,
}) {
  const dialogRef = useRef(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (open && !dialog.open) {
      dialog.showModal();
    } else if (!open && dialog.open) {
      dialog.close();
    }
  }, [open]);

  const handleClose = () => {
    if (dialogRef.current) dialogRef.current.returnValue = "";
    onClose();
  };

  const handleBackdropClick = (e) => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    const rect = dialog.getBoundingClientRect();
    const outside =
      e.clientX < rect.left ||
      e.clientX > rect.right ||
      e.clientY < rect.top ||
      e.clientY > rect.bottom;
    if (outside) dialog.close();
  };

  return (
    <dialog
      ref={dialogRef}
      onClose={handleClose}
      onPointerUp={handleBackdropClick}
      aria-labelledby="hf-settings-title"
      className="drawer-right p-0"
    >
      <div
        className="flex items-center justify-between px-6 py-4 border-b"
        style={{ borderColor: "var(--border-subtle)" }}
      >
        <h1 id="hf-settings-title" className="text-lg font-semibold">
          Settings
        </h1>
        <button
          type="button"
          onClick={() => dialogRef.current?.close()}
          aria-label="Close settings"
          autoFocus
          className="w-10 h-10 flex items-center justify-center rounded-lg cursor-pointer"
          style={{ color: "var(--text-secondary)" }}
        >
          <X className="w-5 h-5" />
        </button>
      </div>

      <div className="flex-1 overflow-y-auto p-6 space-y-7">
        
        <section className="space-y-2.5">
          <h2 className="text-xs font-semibold uppercase tracking-wider" style={{ color: "var(--text-secondary)" }}>
            Appearance
          </h2>
          <div
            className="flex items-center justify-between p-4 rounded-xl border"
            style={{ backgroundColor: "var(--bg-elevated)", borderColor: "var(--border-subtle)" }}
          >
            <div>
              <p className="text-sm font-medium">Theme Mode</p>
              <p className="text-xs" style={{ color: "var(--text-secondary)" }}>
                Warm Slate &amp; Sage ({theme === "dark" ? "Dark" : "Light"})
              </p>
            </div>
            <button
              type="button"
              onClick={toggleTheme}
              className="flex items-center gap-2 px-3.5 py-2 rounded-lg text-sm font-medium min-h-[40px] border cursor-pointer"
              style={{
                backgroundColor: "var(--bg-surface)",
                borderColor: "var(--border-subtle)",
                color: "var(--text-primary)",
              }}
            >
              {theme === "dark" ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
              <span>{theme === "dark" ? "Light" : "Dark"}</span>
            </button>
          </div>
        </section>

        
        <section className="space-y-2.5">
          <h2 className="text-xs font-semibold uppercase tracking-wider" style={{ color: "var(--text-secondary)" }}>
            Demo Preview (LocalStorage)
          </h2>
          <div
            className="p-4 rounded-xl border space-y-3"
            style={{ backgroundColor: "var(--bg-elevated)", borderColor: "var(--border-subtle)" }}
          >
            <p className="text-xs leading-relaxed" style={{ color: "var(--text-secondary)" }}>
              Load sample habits locally in browser storage without modifying your MongoDB database.
            </p>
            {!demoMode ? (
              <button
                type="button"
                onClick={() => {
                  onLoadDemo();
                  dialogRef.current?.close();
                }}
                className="w-full flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl text-xs font-semibold min-h-[42px] cursor-pointer"
                style={{ backgroundColor: "var(--accent-sage)", color: "#111518" }}
              >
                <Database className="w-4 h-4" />
                <span>Load Demo Data</span>
              </button>
            ) : (
              <button
                type="button"
                onClick={() => {
                  onExitDemo();
                  dialogRef.current?.close();
                }}
                className="w-full flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl text-xs font-semibold border min-h-[42px] cursor-pointer"
                style={{ borderColor: "var(--border-subtle)", color: "var(--accent-amber)", backgroundColor: "var(--bg-surface)" }}
              >
                <Trash2 className="w-4 h-4" />
                <span>Exit Demo Mode</span>
              </button>
            )}
          </div>
        </section>

        
        <section className="space-y-2.5">
          <h2 className="text-xs font-semibold uppercase tracking-wider" style={{ color: "var(--text-secondary)" }}>
            Account
          </h2>
          <button
            type="button"
            onClick={() => {
              dialogRef.current?.close();
              onLogout();
            }}
            className="w-full flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl text-sm font-medium border min-h-[44px] cursor-pointer"
            style={{ backgroundColor: "var(--bg-elevated)", borderColor: "var(--border-subtle)" }}
          >
            <LogOut className="w-4 h-4" />
            <span>Sign out / Switch Account</span>
          </button>
        </section>
      </div>
    </dialog>
  );
}

export default SettingsDrawer;
