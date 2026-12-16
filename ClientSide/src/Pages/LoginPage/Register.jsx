import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import api from "../../api/api";

function Register() {
  const [formErrors, setFormErrors] = useState({});
  const [formData, setFormData] = useState({ name: "", email: "", password: "" });
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const RegisterUser = async (e) => {
    e.preventDefault();
    setFormErrors({});
    const { name, email, password } = formData;

    try {
      setLoading(true);
      const res = await api.post(
        "/api/register",
        { name, email, password },
        { headers: { "Content-Type": "application/json" } }
      );

      if (res.data.success) {
        navigate("/auth/login");
      }
    } catch (error) {
      if (error.response?.data?.errors) {
        setFormErrors(error.response.data.errors);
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
            Create your account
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

        <form className="space-y-4" onSubmit={RegisterUser}>
          <div className="space-y-1.5">
            <label htmlFor="name" className="block text-xs font-medium" style={{ color: "var(--text-secondary)" }}>
              Full Name
            </label>
            <input
              type="text"
              id="name"
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              className="w-full px-4 py-2.5 rounded-xl border text-sm min-h-[44px]"
              style={{
                backgroundColor: "var(--bg-elevated)",
                borderColor: formErrors.name ? "var(--accent-amber)" : "var(--border-subtle)",
              }}
              placeholder="Enter your name"
            />
            {formErrors.name && (
              <p className="text-xs" style={{ color: "var(--accent-amber)" }}>
                {formErrors.name}
              </p>
            )}
          </div>

          <div className="space-y-1.5">
            <label htmlFor="email" className="block text-xs font-medium" style={{ color: "var(--text-secondary)" }}>
              Email
            </label>
            <input
              type="email"
              id="email"
              value={formData.email}
              onChange={(e) => setFormData({ ...formData, email: e.target.value })}
              className="w-full px-4 py-2.5 rounded-xl border text-sm min-h-[44px]"
              style={{
                backgroundColor: "var(--bg-elevated)",
                borderColor: formErrors.email ? "var(--accent-amber)" : "var(--border-subtle)",
              }}
              placeholder="you@example.com"
            />
            {formErrors.email && (
              <p className="text-xs" style={{ color: "var(--accent-amber)" }}>
                {formErrors.email}
              </p>
            )}
          </div>

          <div className="space-y-1.5">
            <label htmlFor="password" className="block text-xs font-medium" style={{ color: "var(--text-secondary)" }}>
              Password
            </label>
            <input
              type="password"
              id="password"
              value={formData.password}
              onChange={(e) => setFormData({ ...formData, password: e.target.value })}
              className="w-full px-4 py-2.5 rounded-xl border text-sm min-h-[44px]"
              style={{
                backgroundColor: "var(--bg-elevated)",
                borderColor: formErrors.password ? "var(--accent-amber)" : "var(--border-subtle)",
              }}
              placeholder="Enter password"
            />
            {formErrors.password && (
              <p className="text-xs" style={{ color: "var(--accent-amber)" }}>
                {formErrors.password}
              </p>
            )}
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full py-3 px-4 rounded-xl text-sm font-semibold min-h-[46px] disabled:opacity-50 cursor-pointer"
            style={{ backgroundColor: "var(--accent-sage)", color: "#111518" }}
          >
            {loading ? "Registering..." : "Create Account"}
          </button>
        </form>

        <p className="text-sm text-center" style={{ color: "var(--text-secondary)" }}>
          Already have an account?{" "}
          <Link to="/auth/login" className="font-medium underline" style={{ color: "var(--accent-sage)" }}>
            Sign in
          </Link>
        </p>
      </div>
    </div>
  );
}

export default Register;
