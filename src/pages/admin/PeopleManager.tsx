import { FormEvent, useMemo, useState } from "react";
import { useOperations } from "@/context/OperationsContext";

const initialForm = {
  name: "",
  role: "",
  focus: "",
  photo: ""
};

export default function PeopleManager() {
  const { teamMembers, addTeamMember, updateTeamMember, removeTeamMember } = useOperations();
  const [formState, setFormState] = useState(initialForm);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);

  const orderedMembers = useMemo(() => [...teamMembers].reverse(), [teamMembers]);
  const isEditing = Boolean(editingId);

  function resetForm() {
    setFormState(initialForm);
    setEditingId(null);
    setIsSubmitting(false);
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!formState.name.trim() || !formState.role.trim()) return;
    setIsSubmitting(true);

    if (editingId) {
      updateTeamMember(editingId, {
        ...formState,
        focus: formState.focus || "TBD",
        photo: formState.photo || "/assets/team-keza.svg"
      });
      resetForm();
      return;
    }

    addTeamMember({
      ...formState,
      focus: formState.focus || "TBD",
      photo: formState.photo || "/assets/team-keza.svg"
    });
    resetForm();
  }

  function beginEdit(memberId: string) {
    const target = teamMembers.find((entry) => entry.id === memberId);
    if (!target) return;
    setEditingId(memberId);
    setFormState({ name: target.name, role: target.role, focus: target.focus, photo: target.photo });
  }

  function handleDelete(memberId: string) {
    const confirmed = typeof window === "undefined" ? true : window.confirm("Remove this teammate? You can always add them back later.");
    if (!confirmed) return;
    removeTeamMember(memberId);
    if (editingId === memberId) {
      resetForm();
    }
  }

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: "1.5rem" }}>
      <section
        style={{
          borderRadius: 22,
          background: "var(--surface)",
          border: "1px solid var(--border-soft)",
          padding: "1.5rem",
          boxShadow: "var(--shadow-soft)"
        }}
      >
        <header style={{ marginBottom: "1rem" }}>
          <p style={{ margin: 0, fontSize: 12, textTransform: "uppercase", letterSpacing: 0.6, color: "var(--text-secondary)" }}>
            Team roster • {teamMembers.length} profiles
          </p>
          <h2 style={{ margin: 0 }}>Faces in the wild</h2>
          <p style={{ margin: 0, color: "var(--text-secondary)" }}>
            Keep every operator photo in sync with the public team page. Edit or remove entries anytime.
          </p>
        </header>
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
            gap: "1rem"
          }}
        >
          {orderedMembers.map((member) => (
            <article
              key={member.id}
              style={{
                borderRadius: 18,
                padding: "1rem",
                border: "1px solid var(--border-soft)",
                background: "var(--surface-muted)",
                display: "flex",
                flexDirection: "column",
                gap: "0.65rem"
              }}
            >
              <div
                style={{
                  borderRadius: 16,
                  overflow: "hidden",
                  marginBottom: 12,
                  aspectRatio: "4 / 3",
                  background: "var(--surface)"
                }}
              >
                <img src={member.photo} alt={`${member.name} portrait`} style={{ width: "100%", height: "100%", objectFit: "cover" }} />
              </div>
              <p style={{ margin: 0, fontSize: 12, fontWeight: 600, color: "var(--brand-accent)", textTransform: "uppercase" }}>
                {member.role}
              </p>
              <h3 style={{ margin: "0.2rem 0" }}>{member.name}</h3>
              <p style={{ margin: 0, fontSize: 14, color: "var(--text-secondary)" }}>{member.focus}</p>
              <div style={{ display: "flex", gap: "0.5rem", marginTop: "0.5rem" }}>
                <button
                  type="button"
                  onClick={() => beginEdit(member.id)}
                  style={{
                    flex: 1,
                    borderRadius: 999,
                    border: "1px solid var(--brand-primary)",
                    background: "transparent",
                    padding: "0.4rem 0.6rem",
                    fontWeight: 600,
                    color: "var(--brand-primary)",
                    cursor: "pointer"
                  }}
                >
                  Edit
                </button>
                <button
                  type="button"
                  onClick={() => handleDelete(member.id)}
                  style={{
                    flex: 1,
                    borderRadius: 999,
                    border: "1px solid #c5362c",
                    background: "#c5362c",
                    color: "white",
                    padding: "0.4rem 0.6rem",
                    fontWeight: 600,
                    cursor: "pointer"
                  }}
                >
                  Remove
                </button>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section
        style={{
          borderRadius: 22,
          background: "var(--surface)",
          border: "1px solid var(--border-soft)",
          padding: "1.5rem",
          boxShadow: "var(--shadow-soft)"
        }}
      >
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: "1rem" }}>
          <div>
            <p style={{ margin: 0, fontSize: 12, textTransform: "uppercase", letterSpacing: 0.6, color: "var(--text-secondary)" }}>
              {isEditing ? "Editing profile" : "Add a new teammate"}
            </p>
            <h2 style={{ margin: 0 }}>{isEditing ? "Update teammate details" : "Create teammate"}</h2>
          </div>
          {isEditing && (
            <button
              type="button"
              onClick={resetForm}
              style={{
                borderRadius: 999,
                border: "1px solid var(--border-soft)",
                padding: "0.45rem 1.2rem",
                background: "transparent",
                cursor: "pointer",
                fontWeight: 600
              }}
            >
              Cancel edit
            </button>
          )}
        </div>
        <form
          onSubmit={handleSubmit}
          style={{ display: "grid", gap: "1rem", gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))" }}
        >
          <label style={{ display: "flex", flexDirection: "column", gap: 6 }}>
            Name
            <input
              type="text"
              value={formState.name}
              onChange={(event) => setFormState({ ...formState, name: event.target.value })}
              required
              style={{ borderRadius: 12, border: "1px solid var(--border-soft)", padding: "0.75rem" }}
            />
          </label>
          <label style={{ display: "flex", flexDirection: "column", gap: 6 }}>
            Role
            <input
              type="text"
              value={formState.role}
              onChange={(event) => setFormState({ ...formState, role: event.target.value })}
              required
              style={{ borderRadius: 12, border: "1px solid var(--border-soft)", padding: "0.75rem" }}
            />
          </label>
          <label style={{ display: "flex", flexDirection: "column", gap: 6 }}>
            Focus area
            <input
              type="text"
              value={formState.focus}
              onChange={(event) => setFormState({ ...formState, focus: event.target.value })}
              style={{ borderRadius: 12, border: "1px solid var(--border-soft)", padding: "0.75rem" }}
            />
          </label>
          <label style={{ display: "flex", flexDirection: "column", gap: 6 }}>
            Photo URL
            <input
              type="url"
              value={formState.photo}
              onChange={(event) => setFormState({ ...formState, photo: event.target.value })}
              placeholder="/assets/team-new.svg"
              style={{ borderRadius: 12, border: "1px solid var(--border-soft)", padding: "0.75rem" }}
            />
          </label>
          <div style={{ gridColumn: "1 / -1", display: "flex", justifyContent: "flex-end" }}>
            <button
              type="submit"
              disabled={isSubmitting}
              style={{
                borderRadius: 14,
                border: "none",
                padding: "0.85rem 1.6rem",
                background: isEditing
                  ? "linear-gradient(120deg, #0a7f4d, #13c08f)"
                  : "linear-gradient(120deg, var(--brand-primary), var(--brand-accent))",
                color: "white",
                fontWeight: 700,
                cursor: "pointer",
                opacity: isSubmitting ? 0.7 : 1
              }}
            >
              {isSubmitting ? "Saving..." : isEditing ? "Update profile" : "Save profile"}
            </button>
          </div>
        </form>
      </section>
    </div>
  );
}
