import { useState } from "react";
import { useNavigate } from "react-router-dom";

const ADMIN_EMAIL = "rishabhc394@gmail.com";
const ADMIN_PASSWORD = "1234";

const AdminLogin = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const handleLogin = (e) => {
    e.preventDefault();
    setError("");

    if (email === ADMIN_EMAIL && password === ADMIN_PASSWORD) {
      navigate("/admin");
    } else {
      setError("Invalid email or password.");
    }
  };

  return (
    <div style={{
      minHeight: "100vh",
      background: "#0F172A",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      padding: 24,
      fontFamily: "sans-serif",
    }}>
      <div style={{
        background: "#1E293B",
        border: "1px solid #334155",
        borderRadius: 16,
        padding: "40px 36px",
        width: "100%",
        maxWidth: 420,
      }}>
        <span style={{
          display: "inline-block",
          background: "#1D4ED8",
          color: "#BFDBFE",
          fontSize: 11,
          fontWeight: 700,
          letterSpacing: "0.08em",
          padding: "3px 12px",
          borderRadius: 6,
          marginBottom: 22,
        }}>
          ADMIN ACCESS
        </span>

        <h1 style={{ margin: "0 0 6px", fontSize: 26, fontWeight: 700, color: "#F1F5F9" }}>
          Admin Login
        </h1>
        <p style={{ margin: "0 0 28px", fontSize: 14, color: "#64748B" }}>
          DryCleanPro staff only
        </p>

        <form onSubmit={handleLogin}>
          <div style={{ marginBottom: 16 }}>
            <label style={{ display: "block", fontSize: 13, fontWeight: 500, color: "#94A3B8", marginBottom: 6 }}>
              Email
            </label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="admin@example.com"
              required
              style={{
                width: "100%", boxSizing: "border-box",
                padding: "11px 14px", borderRadius: 8,
                border: "1.5px solid #334155",
                background: "#0F172A", color: "#E2E8F0",
                fontSize: 14, outline: "none",
              }}
            />
          </div>

          <div style={{ marginBottom: 24 }}>
            <label style={{ display: "block", fontSize: 13, fontWeight: 500, color: "#94A3B8", marginBottom: 6 }}>
              Password
            </label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••"
              required
              style={{
                width: "100%", boxSizing: "border-box",
                padding: "11px 14px", borderRadius: 8,
                border: "1.5px solid #334155",
                background: "#0F172A", color: "#E2E8F0",
                fontSize: 14, outline: "none",
              }}
            />
          </div>

          {error && (
            <p style={{ color: "#F87171", fontSize: 13, marginBottom: 16 }}>
              {error}
            </p>
          )}

          <button
            type="submit"
            style={{
              width: "100%", padding: "12px",
              background: "#2563EB", color: "#fff",
              border: "none", borderRadius: 8,
              fontSize: 15, fontWeight: 700, cursor: "pointer",
            }}
          >
            Access Dashboard →
          </button>
        </form>

        <p style={{ textAlign: "center", fontSize: 12, color: "#475569", marginTop: 24 }}>
          Customer?{" "}
          <a href="/" style={{ color: "#3B82F6", textDecoration: "none" }}>
            Go to main site
          </a>
        </p>
      </div>
    </div>
  );
};

export default AdminLogin;
