import { NavLink, Outlet, Link, useNavigate } from "react-router-dom";
import { ThemeToggle } from "@/components/ThemeToggle";
import { useAdminAuth } from "@/context/AdminAuthContext";
import type { PropsWithChildren } from "react";
import { appConfig } from "@/config/appConfig";

const navLinks = [
  { label: "Overview", to: "/admin" },
  { label: "Inventory", to: "/admin/inventory" },
  { label: "Content", to: "/admin/content" },
  { label: "People", to: "/admin/people" }
];

export default function AdminLayout({ children }: PropsWithChildren) {
  const navigate = useNavigate();
  const { logout } = useAdminAuth();
  const { admin } = appConfig;

  function handleLogout() {
    logout();
    navigate("/admin/login");
  }

  return (
    <div className="admin-shell">
      <aside className="admin-shell__sidebar" aria-label="Admin navigation">
        <div>
          <p className="admin-shell__eyebrow">Admin</p>
          <h2 className="admin-shell__title">{admin.consoleName}</h2>
        </div>
        <nav className="admin-shell__nav" aria-label="Admin pages">
          {navLinks.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              className={({ isActive }) =>
                `admin-shell__nav-link ${isActive ? "is-active" : ""}`.trim()
              }
              end={link.to === "/admin"}
            >
              {link.label}
            </NavLink>
          ))}
        </nav>
        <div className="admin-shell__note">
          <p>Need more roles? Extend this console with authentication later.</p>
        </div>
      </aside>
      <div className="admin-shell__content">
        <header className="admin-shell__content-header">
          <div>
            <h1>{admin.consoleHeader}</h1>
            <p>{admin.consoleSubhead}</p>
          </div>
          <div className="admin-shell__controls">
            <ThemeToggle />
            <Link className="admin-shell__view-site" to="/">
              View customer site
            </Link>
            <button type="button" className="admin-shell__logout" onClick={handleLogout}>
              Log out
            </button>
          </div>
        </header>
        {children ?? <Outlet />}
      </div>
    </div>
  );
}
