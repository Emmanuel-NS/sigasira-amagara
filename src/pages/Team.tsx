import { useOperations } from "@/context/OperationsContext";
import { useTheme } from "@/theme/ThemeContext";

export default function Team() {
  const { teamMembers } = useOperations();
  const { mode } = useTheme();
  const isDark = mode === "dark";

  const cardBg = isDark ? "rgba(10,35,24,0.85)" : "var(--surface)";
  const cardBorder = isDark ? "rgba(255,255,255,0.08)" : "var(--border-soft)";

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: "1.5rem" }}>
      <header
        style={{
          borderRadius: 28,
          padding: "2rem",
          background: "linear-gradient(135deg, rgba(9,61,38,0.9), rgba(27,126,85,0.7))",
          color: "white",
          boxShadow: "0 30px 50px rgba(3,22,14,0.4)",
          overflow: "hidden",
          position: "relative"
        }}
      >
        <div style={{ position: "relative", zIndex: 1 }}>
          <p style={{ fontWeight: 700, textTransform: "uppercase", letterSpacing: 1, margin: 0 }}>Our Team</p>
          <h1 style={{ margin: "0.4rem 0" }}>The circle cheering for your wellness.</h1>
          <p style={{ margin: 0, maxWidth: 620, color: "rgba(255,255,255,0.85)" }}>
            Meet the multidisciplinary crew guiding sourcing, coaching, and delivery. Each profile includes their focus
            area plus direct visibility for the admin console.
          </p>
        </div>
        <div
          aria-hidden="true"
          style={{
            position: "absolute",
            inset: 0,
            background: "radial-gradient(circle at 20% 20%, rgba(255,255,255,0.18), transparent 45%)"
          }}
        />
      </header>
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))",
          gap: "1.25rem"
        }}
      >
        {teamMembers.map((member) => (
          <article
            key={member.id}
            style={{
              borderRadius: 24,
              padding: "1.5rem",
              background: cardBg,
              border: `1px solid ${cardBorder}`,
              boxShadow: "0 18px 35px rgba(3,17,10,0.15)",
              display: "flex",
              flexDirection: "column",
              gap: "0.85rem"
            }}
          >
            <div
              style={{
                borderRadius: 20,
                overflow: "hidden",
                position: "relative",
                aspectRatio: "4 / 3",
                background: "rgba(255,255,255,0.08)"
              }}
            >
              <img
                src={member.photo}
                alt={`${member.name} portrait`}
                style={{ width: "100%", height: "100%", objectFit: "cover" }}
              />
              <span
                style={{
                  position: "absolute",
                  bottom: 12,
                  right: 12,
                  background: "rgba(5,5,5,0.35)",
                  color: "white",
                  borderRadius: 12,
                  padding: "0.2rem 0.6rem",
                  fontSize: 12,
                  fontWeight: 600
                }}
              >
                {member.initials}
              </span>
            </div>
            <div>
              <p style={{ margin: 0, fontSize: 12, letterSpacing: 0.8, textTransform: "uppercase", color: "var(--brand-accent)" }}>
                {member.role}
              </p>
              <h3 style={{ margin: "0.2rem 0" }}>{member.name}</h3>
              <p style={{ margin: 0, color: "var(--text-secondary)" }}>{member.focus}</p>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
