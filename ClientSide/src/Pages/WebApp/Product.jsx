import { useState } from "react";
import { Outlet, useNavigate } from "react-router-dom";
import api from "../../api/api";
import ProductNavbar from "./Navbar.jsx";
import MobileNav from "./MobileNav.jsx";
import SettingsDrawer from "./SettingsDrawer.jsx";
import { demoStorage } from "../../utils/demoStorage.js";

function Product({ theme, toggleTheme }) {
  const navigate = useNavigate();
  const [settingsOpen, setSettingsOpen] = useState(false);
  const [demoMode, setDemoMode] = useState(() => demoStorage.isEnabled());

  const handleLogout = async () => {
    try {
      await api.post("/api/logout", {}, { withCredentials: true });
    } catch {
      
    }
    navigate("/auth/login", { replace: true });
  };

  const handleLoadDemo = () => {
    demoStorage.seed();
    setDemoMode(true);
  };

  const handleExitDemo = () => {
    demoStorage.clear();
    setDemoMode(false);
  };

  return (
    <div className="min-h-dvh flex flex-col">
      <ProductNavbar onOpenSettings={() => setSettingsOpen(true)} />

      <main className="flex-1 w-full max-w-3xl mx-auto px-4 pt-6 pb-24 sm:py-8">
        <Outlet context={{ demoMode, handleExitDemo }} />
      </main>

      <MobileNav onOpenSettings={() => setSettingsOpen(true)} />

      <SettingsDrawer
        open={settingsOpen}
        onClose={() => setSettingsOpen(false)}
        theme={theme}
        toggleTheme={toggleTheme}
        demoMode={demoMode}
        onLoadDemo={handleLoadDemo}
        onExitDemo={handleExitDemo}
        onLogout={handleLogout}
      />
    </div>
  );
}

export default Product;
