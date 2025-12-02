import { useEffect, useState } from "react";
import { NavLink, useLocation } from "react-router-dom";
import { Menu, X } from "lucide-react";
import { ThemeToggle } from "./ThemeToggle";
import { useTheme } from "@/theme/ThemeContext";
import { BrandMark } from "./BrandMark";
import { appConfig } from "@/config/appConfig";

const navItems = [
  { label: "Home", href: "/" },
  { label: "Marketplace", href: "/marketplace" },
  { label: "Founder", href: "/founder" },
  { label: "Community", href: "/community" },
  { label: "Our Team", href: "/team" }
];

const { business } = appConfig;

export function Header() {
  const { mode } = useTheme();
  const isDark = mode === "dark";
  const [isMenuOpen, setMenuOpen] = useState(false);
  const [isCompactNav, setIsCompactNav] = useState(false);
  const { pathname } = useLocation();

  useEffect(() => {
    setMenuOpen(false);
  }, [pathname]);

  useEffect(() => {
    const updateCompactState = () => {
      if (typeof window === "undefined") return;
      const query = window.matchMedia("(max-width: 900px)");
      setIsCompactNav(query.matches);

      const listener = (event: MediaQueryListEvent) => {
        setIsCompactNav(event.matches);
      };

      if (typeof query.addEventListener === "function") {
        query.addEventListener("change", listener);
        return () => query.removeEventListener("change", listener);
      } else {
        query.addListener(listener);
        return () => query.removeListener(listener);
      }
    };

    const cleanup = updateCompactState();
    return cleanup;
  }, []);

  useEffect(() => {
    if (!isMenuOpen) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setMenuOpen(false);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isMenuOpen]);

  useEffect(() => {
    if (typeof document === "undefined") return;
    if (!(isMenuOpen && isCompactNav)) return;

    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    return () => {
      document.body.style.overflow = originalOverflow;
    };
  }, [isMenuOpen, isCompactNav]);

  const navHidden = isCompactNav && !isMenuOpen;

  return (
    <header className={`site-header ${isDark ? "is-dark" : "is-light"}`} role="banner">
      <div className="site-header__inner">
        <NavLink to="/" className="site-header__logo" aria-label={`${business.name} home`}>
          <BrandMark size={88} />
        </NavLink>

        <button
          type="button"
          className="site-header__menu-toggle"
          aria-label="Toggle navigation menu"
          aria-controls="primary-navigation"
          aria-haspopup="true"
          aria-expanded={isMenuOpen}
          onClick={() => setMenuOpen((prev) => !prev)}
        >
          {isMenuOpen ? <X size={22} aria-hidden="true" /> : <Menu size={22} aria-hidden="true" />}
          <span className="sr-only">Menu</span>
        </button>

        <nav
          id="primary-navigation"
          className={`site-header__nav ${isMenuOpen ? "is-open" : ""}`.trim()}
          aria-label="Primary navigation"
          aria-hidden={navHidden}
        >
          <ul className="site-header__nav-list">
            {navItems.map((item) => (
              <li key={item.label}>
                <NavLink
                  to={item.href}
                  className={({ isActive }) =>
                    `site-header__nav-link ${isActive ? "is-active" : ""}`.trim()
                  }
                  tabIndex={navHidden ? -1 : undefined}
                >
                  {item.label}
                </NavLink>
              </li>
            ))}
          </ul>
        </nav>

        <div className="site-header__actions">
          <ThemeToggle />
        </div>
      </div>
      {isMenuOpen && isCompactNav && (
        <div className="site-header__overlay" aria-hidden="true" onClick={() => setMenuOpen(false)} />
      )}
    </header>
  );
}
