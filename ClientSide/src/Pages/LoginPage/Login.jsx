import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import api from "../../api/api";

function Login() {
  const [formErrors, setFormErrors] = useState({});
  const [formData, setFormData] = useState({ email: "", password: "" });
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const LoginUser = async (e) => {
    e.preventDefault();
    setLoading(true);
    setFormErrors({});

    try {
      const { email, password } = formData;
      const response = await api.post(
        "/api/login",
        { email, password },
        {
          withCredentials: true,
          headers: { "Content-Type": "application/json" },
        }
      );

      if (response.data.success) {
        const userTimezone = Intl.DateTimeFormat().resolvedOptions().timeZone;
        try {
          const appRes = await api.get("/api/app", {
            withCredentials: true,
            params: { timezone: userTimezone },
            headers: { "Content-Type": "application/json" },
          });

          if (appRes.data.success) {
            navigate("/app", { replace: true });
          }
        } catch (appError) {
          console.error("Error fetching app data or habits:", appError);
          setFormErrors({ general: "Could not load your workspace." });
        }
      }
    } catch (error) {
      if (error.response?.data?.errors) {
        setFormErrors(error.response.data);
      } else if (error.response?.data?.message) {
        setFormErrors({ general: error.response.data.message });
      } else {
        setFormErrors({ general: "Something went wrong. Check server connection." });
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-dvh flex items-center justify-center p-4">
      <div
        className="max-w-md w-full rounded-2xl border p-8 space-y-6"
        style={{
          backgroundColor: "var(--bg-surface)",
          borderColor: "var(--border-subtle)",
          boxShadow: "var(--shadow-card)",
        }}
      >
        <div className="text-center space-y-1.5">
          <Link to="/" className="inline-flex items-center gap-2 text-2xl font-semibold tracking-tight">
            <span className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: "var(--accent-sage)" }} />
            <span>HabitFlow</span>
          </Link>
          <p className="text-sm" style={{ color: "var(--text-secondary)" }}>
            Sign in to continue your daily tracking
          </p>
        </div>

        {formErrors.general && (
          <div
            role="alert"
            className="px-4 py-3 rounded-xl text-sm border"
            style={{
              backgroundColor: "var(--accent-amber-soft)",
              borderColor: "var(--accent-amber)",
              color: "var(--accent-amber)",
            }}
          >
            {formErrors.general}
          </div>
        )}

        <form className="space-y-4" onSubmit={LoginUser}>
          <div className="space-y-1.5">
            <label htmlFor="login-email" className="block text-xs font-medium" style={{ color: "var(--text-secondary)" }}>
              Email
            </label>
            <input
              id="login-email"
              type="email"
              value={formData.email}
              onChange={(e) => setFormData((prev) => ({ ...prev, email: e.target.value }))}
              className="w-full px-4 py-2.5 rounded-xl border text-sm min-h-[44px]"
              style={{
                backgroundColor: "var(--bg-elevated)",
                borderColor: formErrors.errors?.email ? "var(--accent-amber)" : "var(--border-subtle)",
              }}
              placeholder="you@example.com"
              disabled={loading}
            />
            {formErrors.errors?.email && (
              <p className="text-xs" style={{ color: "var(--accent-amber)" }}>
                {formErrors.errors.email}
              </p>
            )}
          </div>

          <div className="space-y-1.5">
            <label htmlFor="login-password" className="block text-xs font-medium" style={{ color: "var(--text-secondary)" }}>
              Password
            </label>
            <input
              id="login-password"
              type="password"
              value={formData.password}
              onChange={(e) => setFormData((prev) => ({ ...prev, password: e.target.value }))}
              className="w-full px-4 py-2.5 rounded-xl border text-sm min-h-[44px]"
              style={{
                backgroundColor: "var(--bg-elevated)",
                borderColor: formErrors.errors?.password ? "var(--accent-amber)" : "var(--border-subtle)",
              }}
              placeholder="Enter password"
              disabled={loading}
            />
            {formErrors.errors?.password && (
              <p className="text-xs" style={{ color: "var(--accent-amber)" }}>
                {formErrors.errors.password}
              </p>
            )}
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full py-3 px-4 rounded-xl text-sm font-semibold min-h-[46px] disabled:opacity-50 cursor-pointer"
            style={{ backgroundColor: "var(--accent-sage)", color: "#111518" }}
          >
            {loading ? "Signing in..." : "Sign In"}
          </button>
        </form>

        <p className="text-sm text-center" style={{ color: "var(--text-secondary)" }}>
          Don&rsquo;t have an account?{" "}
          <Link to="/auth/register" className="font-medium underline" style={{ color: "var(--accent-sage)" }}>
            Register here
          </Link>
        </p>
      </div>
    </div>
  );
}

export default Login;
