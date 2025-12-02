import { CSSProperties, FormEvent, useState } from "react";
import { useOperations } from "@/context/OperationsContext";

interface VideoDraft {
  title: string;
  youtubeId: string;
  theme: string;
  duration: string;
  description: string;
}

interface StoryDraft {
  title: string;
  summary: string;
  impact: string;
  location: string;
  date: string;
  partners: string;
  volunteers: string;
  mediaUrl: string;
}

export default function ContentPlanner() {
  const { communityVideos, communityStories, addCommunityVideo, addCommunityStory } = useOperations();
  const [videoDraft, setVideoDraft] = useState<VideoDraft>({
    title: "",
    youtubeId: "",
    theme: "Healthy Eating",
    duration: "4:30",
    description: ""
  });
  const [storyDraft, setStoryDraft] = useState<StoryDraft>({
    title: "",
    summary: "",
    impact: "",
    location: "",
    date: "",
    partners: "",
    volunteers: "",
    mediaUrl: ""
  });

  function cleanYoutubeId(url: string) {
    if (url.includes("youtube") || url.includes("youtu.be")) {
      const match = url.match(/[?&]v=([^&]+)/);
      if (match) return match[1];
      return url.split("/").pop() ?? url;
    }
    return url;
  }

  function handleVideoSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!videoDraft.title || !videoDraft.youtubeId) return;
    addCommunityVideo({
      title: videoDraft.title.trim(),
      youtubeId: cleanYoutubeId(videoDraft.youtubeId),
      theme: videoDraft.theme.trim() || "Healthy Living",
      duration: videoDraft.duration.trim() || "4:30",
      description: videoDraft.description.trim() || "Newly added via console."
    });
    setVideoDraft((draft) => ({ ...draft, title: "", youtubeId: "", description: "" }));
  }

  function handleStorySubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!storyDraft.title.trim()) return;

    addCommunityStory({
      title: storyDraft.title.trim(),
      summary: storyDraft.summary.trim(),
      impact: storyDraft.impact.trim(),
      location: storyDraft.location.trim(),
      date: storyDraft.date,
      partners: storyDraft.partners.split(",").map((partner) => partner.trim()).filter(Boolean),
      volunteers: Number(storyDraft.volunteers) || 0,
      mediaUrl: storyDraft.mediaUrl.trim() || undefined
    });

    setStoryDraft({
      title: "",
      summary: "",
      impact: "",
      location: "",
      date: "",
      partners: "",
      volunteers: "",
      mediaUrl: ""
    });
  }

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: "1.5rem" }}>
      <section style={sectionStyle}>
        <header style={sectionHeaderStyle}>
          <div>
            <p style={eyebrow}>YouTube playlist</p>
            <h2 style={{ margin: 0 }}>Drop a new wellness video</h2>
          </div>
        </header>
        <div style={gridTwoCols}>
          <form onSubmit={handleVideoSubmit} style={formStyle}>
            <label style={labelStyle}>
              Title
              <input
                value={videoDraft.title}
                onChange={(event) => setVideoDraft((draft) => ({ ...draft, title: event.target.value }))}
                style={inputStyle}
                placeholder="Hydration tips"
                required
              />
            </label>
            <label style={labelStyle}>
              YouTube link or ID
              <input
                value={videoDraft.youtubeId}
                onChange={(event) => setVideoDraft((draft) => ({ ...draft, youtubeId: event.target.value }))}
                style={inputStyle}
                placeholder="https://youtu.be/..."
                required
              />
            </label>
            <label style={labelStyle}>
              Theme tag
              <input
                value={videoDraft.theme}
                onChange={(event) => setVideoDraft((draft) => ({ ...draft, theme: event.target.value }))}
                style={inputStyle}
              />
            </label>
            <label style={labelStyle}>
              Duration
              <input
                value={videoDraft.duration}
                onChange={(event) => setVideoDraft((draft) => ({ ...draft, duration: event.target.value }))}
                style={inputStyle}
                placeholder="4:35"
              />
            </label>
            <label style={labelStyle}>
              Description
              <textarea
                value={videoDraft.description}
                onChange={(event) => setVideoDraft((draft) => ({ ...draft, description: event.target.value }))}
                style={{ ...inputStyle, minHeight: 80 }}
                placeholder="Context for the community feed"
              />
            </label>
            <button type="submit" style={ctaButton}>Queue video</button>
          </form>
          <div>
            <h3 style={{ marginTop: 0 }}>Publishing queue</h3>
            {communityVideos.length === 0 && <p style={{ color: "var(--text-secondary)" }}>No videos scheduled yet.</p>}
            <ul style={{ listStyle: "none", padding: 0, margin: 0, display: "flex", flexDirection: "column", gap: 12 }}>
              {communityVideos.map((video) => (
                <li
                  key={video.id}
                  style={{ border: "1px dashed var(--border-soft)", borderRadius: 14, padding: "0.85rem" }}
                >
                  <strong>{video.title}</strong>
                  <p style={{ margin: 0 }}>Theme: {video.theme}</p>
                  <p style={{ margin: 0 }}>Duration: {video.duration}</p>
                  <code style={{ fontSize: 12 }}>ID: {video.youtubeId}</code>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section style={sectionStyle}>
        <header style={sectionHeaderStyle}>
          <div>
            <p style={eyebrow}>Community give back</p>
            <h2 style={{ margin: 0 }}>Showcase field activations</h2>
          </div>
        </header>
        <div style={gridTwoCols}>
          <form onSubmit={handleStorySubmit} style={formStyle}>
            <label style={labelStyle}>
              Activation title
              <input
                value={storyDraft.title}
                onChange={(event) => setStoryDraft((draft) => ({ ...draft, title: event.target.value }))}
                style={inputStyle}
                placeholder="Diabetes-friendly cooking class"
                required
              />
            </label>
            <label style={labelStyle}>
              Location
              <input
                value={storyDraft.location}
                onChange={(event) => setStoryDraft((draft) => ({ ...draft, location: event.target.value }))}
                style={inputStyle}
                placeholder="Kigali"
              />
            </label>
            <label style={labelStyle}>
              Date
              <input
                type="month"
                value={storyDraft.date}
                onChange={(event) => setStoryDraft((draft) => ({ ...draft, date: event.target.value }))}
                style={inputStyle}
              />
            </label>
            <label style={labelStyle}>
              Summary
              <textarea
                value={storyDraft.summary}
                onChange={(event) => setStoryDraft((draft) => ({ ...draft, summary: event.target.value }))}
                style={{ ...inputStyle, minHeight: 80 }}
                placeholder="What happened on the ground?"
              />
            </label>
            <label style={labelStyle}>
              Impact highlight
              <textarea
                value={storyDraft.impact}
                onChange={(event) => setStoryDraft((draft) => ({ ...draft, impact: event.target.value }))}
                style={{ ...inputStyle, minHeight: 60 }}
                placeholder="120 households onboarded..."
              />
            </label>
            <label style={labelStyle}>
              Partners (comma separated)
              <input
                value={storyDraft.partners}
                onChange={(event) => setStoryDraft((draft) => ({ ...draft, partners: event.target.value }))}
                style={inputStyle}
              />
            </label>
            <label style={labelStyle}>
              Volunteers involved
              <input
                type="number"
                min="0"
                value={storyDraft.volunteers}
                onChange={(event) => setStoryDraft((draft) => ({ ...draft, volunteers: event.target.value }))}
                style={inputStyle}
              />
            </label>
            <label style={labelStyle}>
              Image or illustration path
              <input
                value={storyDraft.mediaUrl}
                onChange={(event) => setStoryDraft((draft) => ({ ...draft, mediaUrl: event.target.value }))}
                style={inputStyle}
                placeholder="/assets/community-new.svg"
              />
            </label>
            <button type="submit" style={ctaButton}>Publish story</button>
          </form>
          <div>
            <h3 style={{ marginTop: 0 }}>Activations log</h3>
            {communityStories.length === 0 && <p style={{ color: "var(--text-secondary)" }}>Bring your first idea to life above.</p>}
            <ul style={{ listStyle: "none", padding: 0, margin: 0, display: "flex", flexDirection: "column", gap: 12 }}>
              {communityStories.map((story) => (
                <li
                  key={story.id}
                  style={{ border: "1px dashed var(--border-soft)", borderRadius: 14, padding: "0.85rem" }}
                >
                  <strong>{story.title}</strong>
                  <p style={{ margin: 0 }}>{story.location || "Location TBD"}</p>
                  <small>{story.date || "Date TBD"}</small>
                  <p style={{ margin: "0.4rem 0", color: "var(--text-secondary)" }}>{story.summary}</p>
                  <small>Partners: {story.partners.join(", ") || "TBD"}</small>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>
    </div>
  );
}

const sectionStyle: CSSProperties = {
  background: "var(--surface)",
  borderRadius: 24,
  padding: "1.5rem",
  border: "1px solid var(--border-soft)",
  boxShadow: "var(--shadow-soft)"
};

const sectionHeaderStyle: CSSProperties = {
  display: "flex",
  justifyContent: "space-between",
  alignItems: "center",
  marginBottom: "1rem"
};

const gridTwoCols: CSSProperties = {
  display: "grid",
  gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))",
  gap: "1rem"
};

const formStyle: CSSProperties = {
  display: "flex",
  flexDirection: "column",
  gap: "0.85rem"
};

const labelStyle: CSSProperties = {
  display: "flex",
  flexDirection: "column",
  fontSize: 13,
  fontWeight: 600,
  gap: "0.3rem"
};

const inputStyle: CSSProperties = {
  borderRadius: 12,
  border: "1px solid var(--border-soft)",
  padding: "0.65rem",
  fontSize: 14,
  background: "var(--surface-muted)"
};

const ctaButton: CSSProperties = {
  borderRadius: 12,
  border: "none",
  padding: "0.75rem 1rem",
  background: "var(--brand-orange)",
  color: "white",
  fontWeight: 700,
  cursor: "pointer"
};

const eyebrow: CSSProperties = {
  margin: 0,
  fontSize: 12,
  textTransform: "uppercase",
  letterSpacing: 1,
  color: "var(--text-secondary)"
};
