import { Link } from "react-router-dom";
import { ArrowRight, HeartPulse, PackageSearch, Recycle } from "lucide-react";
import { useOperations } from "@/context/OperationsContext";
import { useTheme } from "@/theme/ThemeContext";
import { BrandMark } from "@/components/BrandMark";
import { appConfig } from "@/config/appConfig";

const missions = [
  {
    title: "Mission",
    text: "We help people stay healthy and fit with natural products plus access to skin care and wellness information.",
    tone: "mission"
  },
  {
    title: "Vision",
    text: "Become Africa's leading provider of healthy, innovative products that elevate every community we serve.",
    tone: "vision"
  }
];

const pillars = [
  {
    icon: HeartPulse,
    title: "Whole-body focus",
    text: "Thoughtful bundles mixing food, skincare, and coaching to meet a family's needs."
  },
  {
    icon: PackageSearch,
    title: "Transparent sourcing",
    text: "Ingredient stories from our soybean cooperatives and botanical gardens."
  },
  {
    icon: Recycle,
    title: "Circular care",
    text: "Returnable jars, composting guidance, and reusable insulated crates."
  }
];

export default function Home() {
  const { categories } = useOperations();
  const { mode } = useTheme();
  const isDark = mode === "dark";
  const { business, marketing } = appConfig;
  const hotlineHref = `tel:${business.phone.replace(/\s+/g, "")}`;

  const heroBackground = isDark
    ? "linear-gradient(135deg, #0b1f17, #132a21)"
    : "linear-gradient(135deg, var(--brand-cream), #fff)";
  const heroHeadingColor = isDark ? "#f2fff6" : "var(--text-primary)";
  const heroBodyColor = isDark ? "#cadec9" : "var(--text-secondary)";
  const statLabelColor = isDark ? "#c3d9cb" : "var(--text-secondary)";
  const statValueColor = isDark ? "#fff8d6" : "var(--text-primary)";
  const spotlightCardBg = isDark ? "linear-gradient(145deg, #050c09, #0f1c15)" : "var(--surface)";
  const spotlightBorder = isDark ? "rgba(255,255,255,0.08)" : "var(--border-soft)";

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: "2.5rem" }}>
      <section
        style={{
          borderRadius: 32,
          padding: "2.5rem",
          background: heroBackground,
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))",
          gap: "2rem",
          alignItems: "center",
          border: `1px solid ${spotlightBorder}`,
          boxShadow: "var(--shadow-soft)"
        }}
      >
        <div>
          <p style={{ margin: 0, textTransform: "uppercase", letterSpacing: 1, color: "var(--brand-primary)", fontWeight: 700 }}>
            {business.name}
          </p>
          <h1 style={{ fontSize: 42, margin: "0.3rem 0 0.8rem", color: heroHeadingColor }}>
            Honest foods, skincare, and education for every wellness journey.
          </h1>
          <p style={{ fontSize: 16, color: heroBodyColor, marginTop: 0 }}>
            Crafted from Rwanda's superfoods with love from founder Albine Mwizera Ineza.
          </p>
          <div style={{ display: "flex", gap: "0.75rem", flexWrap: "wrap", marginTop: "1.25rem" }}>
            <Link
              to="/marketplace"
              style={{
                borderRadius: 999,
                padding: "0.8rem 1.5rem",
                background: "linear-gradient(120deg, var(--brand-primary), var(--brand-accent))",
                color: "white",
                fontWeight: 700,
                textDecoration: "none"
              }}
            >
              Explore Marketplace
            </Link>
            <Link
              to="/founder"
              style={{
                borderRadius: 999,
                padding: "0.8rem 1.5rem",
                border: "1px solid var(--brand-primary)",
                color: "var(--brand-primary)",
                fontWeight: 700,
                textDecoration: "none"
              }}
            >
              Meet the Founder
            </Link>
          </div>
          <dl
            style={{
              marginTop: "2rem",
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(140px, 1fr))",
              gap: "1rem"
            }}
          >
            {marketing.stats.map((stat) => (
              <div key={stat.label}>
                <dt style={{ fontSize: 13, color: statLabelColor, marginBottom: 4 }}>{stat.label}</dt>
                <dd style={{ margin: 0 }}>
                  <div style={{ fontSize: 32, fontWeight: 700, color: statValueColor }}>{stat.value}</div>
                  <small style={{ color: statLabelColor }}>{stat.detail}</small>
                </dd>
              </div>
            ))}
          </dl>
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: "1.25rem" }}>
          <div
            style={{
              background: spotlightCardBg,
              borderRadius: 24,
              padding: "1.5rem",
              border: `1px solid ${spotlightBorder}`,
              display: "flex",
              alignItems: "center",
              justifyContent: "center"
            }}
          >
            <BrandMark size={280} />
          </div>
          <div
            style={{
              background: spotlightCardBg,
              borderRadius: 24,
              padding: "1.75rem",
              border: `1px solid ${spotlightBorder}`,
              display: "flex",
              flexDirection: "column",
              gap: "0.85rem"
            }}
          >
            <p style={{ margin: 0, color: heroHeadingColor, fontSize: 18, fontWeight: 700 }}>Community deliveries</p>
            <p style={{ margin: 0, color: heroBodyColor }}>
              "We deliver right to your door with freshness you can feel." WhatsApp concierge confirms every order before
              it leaves Kigali.
            </p>
            <div style={{ display: "flex", flexWrap: "wrap", gap: "0.75rem" }}>
              <div style={{ minWidth: 120 }}>
                <strong style={{ color: heroHeadingColor, fontSize: 28 }}>48h</strong>
                <p style={{ margin: 0, fontSize: 13, color: heroBodyColor }}>Upcountry delivery window</p>
              </div>
              <div style={{ minWidth: 120 }}>
                <a href={hotlineHref} style={{ color: heroHeadingColor, fontSize: 28, fontWeight: 700, textDecoration: "none" }}>
                  {business.phone}
                </a>
                <p style={{ margin: 0, fontSize: 13, color: heroBodyColor }}>WhatsApp hotline</p>
              </div>
            </div>
            <Link to="/community" style={{ fontWeight: 600, color: "var(--brand-accent)", display: "inline-flex", gap: 6 }}>
              Community give back <ArrowRight size={18} />
            </Link>
          </div>
        </div>
      </section>

      <section>
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
            gap: "1rem"
          }}
        >
          {missions.map((mission) => (
            <article
              key={mission.title}
              style={{
                background: "var(--surface)",
                borderRadius: 22,
                padding: "1.75rem",
                border: "1px solid var(--border-soft)",
                boxShadow: "var(--shadow-soft)"
              }}
            >
              <h3 style={{ marginTop: 0, color: mission.tone === "mission" ? "var(--brand-primary)" : "var(--brand-accent)" }}>
                Our {mission.title}
              </h3>
              <p style={{ marginBottom: 0 }}>{mission.text}</p>
            </article>
          ))}
        </div>
      </section>

      <section>
        <header style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "1rem" }}>
          <div>
            <h2 style={{ margin: 0 }}>What makes us different</h2>
            <p style={{ margin: 0, color: "var(--text-secondary)" }}>
              Built from listening to our customers and community partners.
            </p>
          </div>
          <Link to="/community" style={{ textDecoration: "none", color: "var(--brand-accent)", fontWeight: 600 }}>
            See impact stories →
          </Link>
        </header>
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))",
            gap: "1rem"
          }}
        >
          {pillars.map((pillar) => (
            <article
              key={pillar.title}
              style={{
                padding: "1.5rem",
                borderRadius: 20,
                border: "1px solid var(--border-soft)",
                background: "var(--surface)",
                boxShadow: "var(--shadow-soft)",
                display: "flex",
                flexDirection: "column",
                gap: "0.75rem"
              }}
            >
              <pillar.icon color="var(--brand-accent)" />
              <h3 style={{ margin: 0 }}>{pillar.title}</h3>
              <p style={{ margin: 0, color: "var(--text-secondary)" }}>{pillar.text}</p>
            </article>
          ))}
        </div>
      </section>

      <section>
        <header style={{ marginBottom: "1rem" }}>
          <p style={{ textTransform: "uppercase", letterSpacing: 1, color: "var(--brand-primary)", fontWeight: 700, margin: 0 }}>
            Featured categories
          </p>
          <h2 style={{ margin: 0 }}>Tailored programs managed in the admin console</h2>
        </header>
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))",
            gap: "1rem"
          }}
        >
          {categories.map((category) => (
            <article
              key={category.id}
              style={{
                borderRadius: 22,
                padding: "1.5rem",
                border: "1px solid var(--border-soft)",
                background: "var(--surface)",
                boxShadow: "var(--shadow-soft)",
                display: "flex",
                flexDirection: "column",
                gap: "0.6rem"
              }}
            >
              <small style={{ textTransform: "uppercase", fontWeight: 600, color: "var(--brand-accent)" }}>{category.pickupWindow}</small>
              <h3 style={{ margin: 0 }}>{category.title}</h3>
              <p style={{ margin: 0, color: "var(--text-secondary)" }}>{category.tagline}</p>
              <p style={{ margin: 0, color: "var(--text-secondary)", fontSize: 13 }}>{category.focus}</p>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}
