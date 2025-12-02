import { founderProfile } from "@/data/founder";
import { Quote, Sparkles } from "lucide-react";

export default function Founder() {
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: "1.75rem" }}>
      <header>
        <p style={{ color: "var(--brand-green)", textTransform: "uppercase", fontWeight: 700 }}>Founder Inspiration</p>
        <h1 style={{ marginTop: 0 }}>{founderProfile.name}</h1>
        <p style={{ color: "var(--text-secondary)", maxWidth: 720 }}>{founderProfile.bio}</p>
      </header>

      <section
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))",
          gap: "1.5rem"
        }}
      >
        <article
          style={{
            borderRadius: 24,
            padding: "1.75rem",
            background: "var(--surface)",
            border: "1px solid var(--border-soft)",
            boxShadow: "var(--shadow-soft)",
            display: "flex",
            flexDirection: "column",
            gap: "1rem"
          }}
        >
          <Quote size={40} color="var(--brand-orange)" />
          <p style={{ fontSize: 20, fontStyle: "italic" }}>{founderProfile.mantra}</p>
          <p style={{ margin: 0, color: "var(--text-secondary)" }}>{founderProfile.title}</p>
        </article>
        <article
          style={{
            borderRadius: 24,
            padding: "1.75rem",
            background: "var(--surface)",
            border: "1px solid var(--border-soft)",
            boxShadow: "var(--shadow-soft)"
          }}
        >
          <h3>Highlights</h3>
          <ul style={{ paddingInlineStart: 18, marginTop: 0 }}>
            {founderProfile.highlights.map((highlight) => (
              <li key={highlight} style={{ marginBottom: 8 }}>
                {highlight}
              </li>
            ))}
          </ul>
        </article>
      </section>

      <section>
        <h2>Milestones</h2>
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
            gap: "1rem"
          }}
        >
          {founderProfile.milestones.map((step) => (
            <article
              key={step.year}
              style={{
                background: "var(--surface)",
                border: "1px solid var(--border-soft)",
                borderRadius: 20,
                padding: "1.25rem",
                position: "relative"
              }}
            >
              <div style={{ fontSize: 32, fontWeight: 700, color: "var(--brand-orange)" }}>{step.year}</div>
              <h3 style={{ marginBottom: 4 }}>{step.title}</h3>
              <p style={{ marginTop: 0, color: "var(--text-secondary)" }}>{step.detail}</p>
            </article>
          ))}
        </div>
      </section>

      <section>
        <div
          style={{
            borderRadius: 28,
            padding: "1.5rem",
            background: "linear-gradient(120deg, rgba(8,127,76,0.15), rgba(241,90,36,0.15))",
            display: "flex",
            gap: "1rem",
            alignItems: "center"
          }}
        >
          <Sparkles color="var(--brand-orange)" size={42} />
          <div>
            <h3 style={{ margin: 0 }}>Founder in Residence</h3>
            <p style={{ marginTop: 0, color: "var(--text-secondary)" }}>
              Invite Albine to speak at health summits or host in-store demos. Admins can upload new stories from the console.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
