import { Link } from "react-router-dom";
import { appConfig } from "@/config/appConfig";

export function Footer() {
  const { business } = appConfig;
  const phoneHref = `tel:${business.phone.replace(/\s+/g, "")}`;
  const emailHref = `mailto:${business.email}`;

  return (
    <footer
      style={{
        background: "var(--brand-primary-dark)",
        color: "white",
        padding: "2.5rem 1.5rem",
        marginTop: "4rem",
        borderTop: "4px solid var(--brand-accent)"
      }}
    >
      <div
        style={{
          maxWidth: 1200,
          margin: "0 auto",
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
          gap: "1.5rem"
        }}
      >
        <div>
          <h3 style={{ marginTop: 0 }}>{business.name}</h3>
          <p>{business.tagline}</p>
          <p style={{ fontSize: 14, opacity: 0.8 }}>
            We champion African wellness through honest food, skincare, and knowledge.
          </p>
        </div>
        <div>
          <h4 style={{ marginBottom: 8 }}>Visit Us</h4>
          <address style={{ margin: 0, fontStyle: "normal", display: "flex", flexDirection: "column", gap: 4 }}>
            <span>{business.location}</span>
            <a href={phoneHref} style={{ color: "inherit", textDecoration: "none" }}>
              {business.phone}
            </a>
            <a href={emailHref} style={{ color: "inherit", textDecoration: "none" }}>
              {business.email}
            </a>
          </address>
        </div>
        <div>
          <h4 style={{ marginBottom: 8 }}>Quick Links</h4>
          <ul style={{ listStyle: "none", padding: 0, margin: 0, lineHeight: 1.8 }}>
            <li>
              <Link to="/marketplace" style={{ color: "inherit", textDecoration: "none" }}>
                Marketplace
              </Link>
            </li>
            <li>
              <Link to="/community" style={{ color: "inherit", textDecoration: "none" }}>
                Community Give Back
              </Link>
            </li>
          </ul>
        </div>
        <div>
          <h4 style={{ marginBottom: 8 }}>Delivery Promise</h4>
          <p style={{ margin: 0 }}>{business.deliveryPromise}</p>
        </div>
      </div>
      <p style={{ textAlign: "center", marginTop: "2rem", fontSize: 13, opacity: 0.7 }}>
        © {new Date().getFullYear()} {business.name}. All rights reserved.
      </p>
    </footer>
  );
}
