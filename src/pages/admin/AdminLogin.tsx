import { FormEvent, useEffect, useState } from "react";
import { useNavigate, useLocation, type Location, Link } from "react-router-dom";
import { useAdminAuth } from "@/context/AdminAuthContext";
import { appConfig } from "@/config/appConfig";

interface LocationState {
  from?: Location;
}

export default function AdminLogin() {
  const { login, isAuthenticated } = useAdminAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [passcode, setPasscode] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const redirectPath = (location.state as LocationState | null)?.from?.pathname ?? "/admin";
  const { admin } = appConfig;

  useEffect(() => {
    if (isAuthenticated) {
      navigate(redirectPath, { replace: true });
    }
  }, [isAuthenticated, navigate, redirectPath]);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setIsSubmitting(true);
    setError(null);

    const success = login(passcode);
    if (success) {
      navigate(redirectPath, { replace: true });
      return;
    }

    setError("Incorrect passcode. Please try again.");
    setIsSubmitting(false);
  }

  return (
    <div style={{ display: "flex", justifyContent: "center", alignItems: "center", minHeight: "60vh" }}>
      <form
        onSubmit={handleSubmit}
        style={{
          width: "100%",
          maxWidth: 420,
          background: "var(--surface)",
          borderRadius: 24,
          padding: "2rem",
          border: "1px solid var(--border-soft)",
          boxShadow: "var(--shadow-soft)",
          display: "flex",
          flexDirection: "column",
          gap: "1rem"
        }}
        aria-describedby={error ? "admin-login-error" : undefined}
      >
        <div>
          <p style={{ margin: 0, textTransform: "uppercase", letterSpacing: 1, fontSize: 12, color: "var(--text-secondary)" }}>
            Admin Console
          </p>
          <h1 style={{ marginTop: 6, marginBottom: 12 }}>Enter the access passcode</h1>
          <p style={{ margin: 0, color: "var(--text-secondary)" }}>
            {admin.loginNotice}
          </p>
        </div>
        <label style={{ display: "flex", flexDirection: "column", gap: 6, fontWeight: 600 }}>
          Passcode
          <input
            type="password"
            value={passcode}
            onChange={(event) => setPasscode(event.target.value)}
            style={{
              borderRadius: 12,
              border: "1px solid var(--border-soft)",
              padding: "0.85rem",
              fontSize: 16
            }}
            autoComplete="off"
            aria-required="true"
          />
        </label>
        {error && (
          <p id="admin-login-error" style={{ color: "#c0362c", margin: 0 }}>
            {error}
          </p>
        )}
        <button
          type="submit"
          disabled={isSubmitting}
          style={{
            borderRadius: 12,
            border: "none",
            padding: "0.9rem 1.2rem",
            background: "linear-gradient(120deg, var(--brand-primary), var(--brand-accent))",
            color: "white",
            fontWeight: 700,
            cursor: "pointer",
            opacity: isSubmitting ? 0.7 : 1
          }}
        >
          {isSubmitting ? "Checking..." : "Unlock admin"}
        </button>
        <p style={{ margin: 0, fontSize: 14 }}>
          Prefer the public experience? <Link to="/" style={{ color: "var(--brand-accent)" }}>Return to the main site</Link>.
        </p>
      </form>
    </div>
  );
}
