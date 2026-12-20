import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";

function DialogLab() {
  const [isOpen, setIsOpen] = useState(false);
  const [lastAction, setLastAction] = useState("Not closed yet");
  const drawerRef = useRef(null);
  const silentClicksRef = useRef(0);
  const [renderCount, setRenderCount] = useState(1);

  useEffect(() => {
    const dialog = drawerRef.current;
    if (!dialog) return;

    if (isOpen && !dialog.open) {
      dialog.showModal();
    } else if (!isOpen && dialog.open) {
      dialog.close();
    }
  }, [isOpen]);

  const handleNativeClose = () => {
    const returnVal = drawerRef.current?.returnValue || "closed (Esc or backdrop)";
    setLastAction(returnVal);
    if (drawerRef.current) drawerRef.current.returnValue = "";
    setIsOpen(false);
  };

  const handleBackdropClick = (e) => {
    const dialog = drawerRef.current;
    if (!dialog) return;
    const rect = dialog.getBoundingClientRect();
    const clickedOutside =
      e.clientX < rect.left ||
      e.clientX > rect.right ||
      e.clientY < rect.top ||
      e.clientY > rect.bottom;

    if (clickedOutside) {
      dialog.close("backdrop-click");
    }
  };

  return (
    <div className="min-h-dvh p-6 max-w-2xl mx-auto space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold">Testing Lab: useRef + &lt;dialog&gt;</h1>
        <Link to="/app" className="text-sm underline" style={{ color: "var(--accent-sage)" }}>
          Back to App
        </Link>
      </div>

      <section
        className="p-5 rounded-2xl border space-y-3"
        style={{ backgroundColor: "var(--bg-surface)", borderColor: "var(--border-subtle)" }}
      >
        <h2 className="text-base font-semibold">1. Slide-Over Drawer Mockup (like SettingsDrawer)</h2>
        <p className="text-sm" style={{ color: "var(--text-secondary)" }}>
          Click the button to set <code>isOpen = true</code>. The <code>useEffect</code> sees that
          change and calls <code>drawerRef.current.showModal()</code> on the real HTML{" "}
          <code>&lt;dialog&gt;</code>.
        </p>
        <div className="flex flex-wrap items-center gap-3">
          <button
            type="button"
            onClick={() => setIsOpen(true)}
            className="px-4 py-2.5 rounded-xl text-sm font-semibold cursor-pointer"
            style={{ backgroundColor: "var(--accent-sage)", color: "#111518" }}
          >
            Open Mockup Drawer
          </button>
          <span className="text-xs" style={{ color: "var(--text-secondary)" }}>
            Last close reason: <strong>{lastAction}</strong>
          </span>
        </div>
      </section>

      <section
        className="p-5 rounded-2xl border space-y-3"
        style={{ backgroundColor: "var(--bg-surface)", borderColor: "var(--border-subtle)" }}
      >
        <h2 className="text-base font-semibold">2. useRef vs useState Re-render Test</h2>
        <p className="text-sm" style={{ color: "var(--text-secondary)" }}>
          Clicking &ldquo;Increment Ref&rdquo; updates <code>silentClicksRef.current</code> in memory
          without re-drawing the screen. Clicking &ldquo;Force Re-render&rdquo; updates{" "}
          <code>useState</code>, which re-draws the screen and reveals the updated ref number!
        </p>
        <div className="flex flex-wrap gap-3">
          <button
            type="button"
            onClick={() => {
              silentClicksRef.current += 1;
              console.log("silentClicksRef.current is now:", silentClicksRef.current);
            }}
            className="px-4 py-2 rounded-xl text-xs font-semibold border cursor-pointer"
            style={{ backgroundColor: "var(--bg-elevated)", borderColor: "var(--border-subtle)" }}
          >
            Increment Ref (No Re-render)
          </button>
          <button
            type="button"
            onClick={() => setRenderCount((c) => c + 1)}
            className="px-4 py-2 rounded-xl text-xs font-semibold border cursor-pointer"
            style={{ backgroundColor: "var(--bg-elevated)", borderColor: "var(--border-subtle)" }}
          >
            Force Re-render (useState)
          </button>
        </div>
        <p className="text-xs tabular-nums" style={{ color: "var(--text-secondary)" }}>
          Screen renders: <strong>{renderCount}</strong> ·{" "}
          <code>silentClicksRef.current</code>: <strong>{silentClicksRef.current}</strong>
        </p>
      </section>

      <dialog
        ref={drawerRef}
        onClose={handleNativeClose}
        onPointerUp={handleBackdropClick}
        className="drawer-right p-0"
      >
        <div
          className="flex items-center justify-between px-6 py-4 border-b"
          style={{ borderColor: "var(--border-subtle)" }}
        >
          <h2 className="text-lg font-semibold">Mockup Drawer</h2>
          <button
            type="button"
            onClick={() => drawerRef.current?.close("x-button")}
            className="px-3 py-1 rounded-lg text-xs border cursor-pointer"
            style={{ borderColor: "var(--border-subtle)" }}
          >
            Close (X)
          </button>
        </div>

        <div className="p-6 space-y-4 text-sm" style={{ color: "var(--text-secondary)" }}>
          <p>
            This panel is a native <code>&lt;dialog&gt;</code> element opened with{" "}
            <code>drawerRef.current.showModal()</code>.
          </p>
          <p>Try closing it in 3 different ways:</p>
          <ul className="list-disc pl-5 space-y-1">
            <li>Press the <strong>Esc</strong> key on your keyboard</li>
            <li>Click the dark blurred area outside this drawer</li>
            <li>Click one of the buttons below</li>
          </ul>
          <div className="flex gap-2 pt-2">
            <button
              type="button"
              onClick={() => drawerRef.current?.close("saved")}
              className="px-4 py-2 rounded-xl text-xs font-semibold cursor-pointer"
              style={{ backgroundColor: "var(--accent-sage)", color: "#111518" }}
            >
              Save &amp; Close
            </button>
            <button
              type="button"
              onClick={() => drawerRef.current?.close("cancelled")}
              className="px-4 py-2 rounded-xl text-xs font-semibold border cursor-pointer"
              style={{ borderColor: "var(--border-subtle)" }}
            >
              Cancel
            </button>
          </div>
        </div>
      </dialog>
    </div>
  );
}

export default DialogLab;
