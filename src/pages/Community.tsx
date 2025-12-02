import { Link } from "react-router-dom";
import { useOperations } from "@/context/OperationsContext";

export default function Community() {
  const { communityStories, communityVideos } = useOperations();

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: "1.5rem" }}>
      <header>
        <p style={{ color: "var(--brand-green)", textTransform: "uppercase", fontWeight: 700 }}>Community Give Back</p>
        <h1 style={{ marginTop: 0 }}>Healthcare education on the road and online.</h1>
        <p style={{ color: "var(--text-secondary)", maxWidth: 640 }}>
          Admins can refresh playlists and on-site activations from the console. Below is the current public view.
        </p>
      </header>

      <section>
        <h2 style={{ marginBottom: "1rem" }}>Video classroom</h2>
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
            gap: "1rem"
          }}
        >
          {communityVideos.map((video) => (
            <article
              key={video.id}
              style={{
                borderRadius: 20,
                background: "var(--surface)",
                border: "1px solid var(--border-soft)",
                overflow: "hidden",
                boxShadow: "var(--shadow-soft)"
              }}
            >
              <div style={{ position: "relative", paddingTop: "56.25%" }}>
                <iframe
                  src={`https://www.youtube.com/embed/${video.youtubeId}`}
                  title={video.title}
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  style={{
                    position: "absolute",
                    inset: 0,
                    width: "100%",
                    height: "100%",
                    border: 0
                  }}
                ></iframe>
              </div>
              <div style={{ padding: "1rem" }}>
                <p style={{ margin: 0, fontSize: 12, textTransform: "uppercase", color: "var(--brand-green)", fontWeight: 700 }}>
                  {video.theme} • {video.duration}
                </p>
                <h3 style={{ marginTop: 6 }}>{video.title}</h3>
                <p style={{ margin: 0, color: "var(--text-secondary)", fontSize: 13 }}>{video.description}</p>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section>
        <h2 style={{ marginBottom: "1rem" }}>On-site activations</h2>
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))",
            gap: "1rem"
          }}
        >
          {communityStories.map((story) => (
            <article
              key={story.id}
              style={{
                borderRadius: 18,
                padding: "1.25rem",
                background: "var(--surface)",
                border: "1px solid var(--border-soft)",
                boxShadow: "var(--shadow-soft)"
              }}
            >
              <p style={{ margin: 0, fontSize: 13, color: "var(--brand-orange)", fontWeight: 600 }}>{story.date}</p>
              <h3 style={{ margin: "0.4rem 0" }}>{story.title}</h3>
              {story.mediaUrl && (
                <div
                  style={{
                    borderRadius: 14,
                    overflow: "hidden",
                    border: "1px solid var(--border-soft)",
                    marginBottom: 8
                  }}
                >
                  <img src={story.mediaUrl} alt={story.title} style={{ width: "100%", height: 140, objectFit: "cover" }} />
                </div>
              )}
              <p style={{ margin: 0, color: "var(--text-secondary)" }}>{story.summary}</p>
              <p style={{ margin: "0.4rem 0", fontSize: 13 }}>{story.impact}</p>
              <span style={{ fontSize: 12, color: "var(--text-secondary)" }}>{story.location}</span>
              <small style={{ display: "block", color: "var(--text-secondary)" }}>
                Partners: {story.partners.join(", ")} • Volunteers: {story.volunteers}
              </small>
            </article>
          ))}
        </div>
      </section>

      <section
        style={{
          borderRadius: 20,
          padding: "1.2rem",
          border: "1px solid var(--border-soft)",
          background: "var(--surface)",
          display: "flex",
          justifyContent: "space-between",
          flexWrap: "wrap",
          gap: "1rem",
          alignItems: "center"
        }}
      >
        <div>
          <h3 style={{ margin: 0 }}>Partner with us</h3>
          <p style={{ margin: 0, color: "var(--text-secondary)" }}>
            Clinics, schools, and NGOs can request workshops and co-branded care packs.
          </p>
        </div>
        <p style={{ margin: 0, fontWeight: 600, color: "var(--text-secondary)" }}>
          Operations partners access the console directly via the /admin route.
        </p>
      </section>
    </div>
  );
}
