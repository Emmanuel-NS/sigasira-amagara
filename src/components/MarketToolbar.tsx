import { Search } from "lucide-react";
import { useId } from "react";

export type SortOption = "featured" | "price-low" | "price-high" | "rating";

interface MarketToolbarProps {
  search: string;
  onSearchChange: (value: string) => void;
  categories: { id: string; title: string }[];
  activeCategory: string;
  onCategoryChange: (value: string) => void;
  sort: SortOption;
  onSortChange: (value: SortOption) => void;
}

export function MarketToolbar({
  search,
  onSearchChange,
  categories,
  activeCategory,
  onCategoryChange,
  sort,
  onSortChange
}: MarketToolbarProps) {
  const searchId = useId();
  const categoryGroupId = useId();
  const sortGroupId = useId();
  const sectionHeadingId = useId();

  return (
    <section
      aria-labelledby={sectionHeadingId}
      style={{
        display: "flex",
        flexDirection: "column",
        gap: "1rem",
        background: "var(--surface)",
        padding: "1rem",
        borderRadius: 20,
        border: "1px solid var(--border-soft)",
        boxShadow: "var(--shadow-soft)"
      }}
    >
      <h2 id={sectionHeadingId} className="sr-only">
        Marketplace filters
      </h2>
      <div
        style={{
          display: "flex",
          gap: "0.75rem",
          alignItems: "center",
          border: "1px solid var(--border-soft)",
          borderRadius: 999,
          padding: "0.35rem 0.75rem",
          background: "var(--surface-muted)"
        }}
      >
        <Search size={18} color="var(--text-secondary)" />
        <input
          id={searchId}
          type="search"
          value={search}
          onChange={(event) => onSearchChange(event.target.value)}
          placeholder="Search ingredients, benefits, moods"
          style={{
            flex: 1,
            border: "none",
            background: "transparent",
            fontSize: 14,
            color: "var(--text-primary)"
          }}
          aria-label="Search marketplace products"
          autoComplete="off"
        />
      </div>
      <fieldset style={{ border: "none", padding: 0, margin: 0 }}>
        <legend id={categoryGroupId} style={{ fontSize: 13, fontWeight: 700, marginBottom: 8 }}>
          Filter by category
        </legend>
        <div style={{ display: "flex", gap: "0.5rem", flexWrap: "wrap" }}>
          {[{ id: "all", title: "All" }, ...categories].map((category) => {
            const selected = activeCategory === category.id;
            return (
              <button
                key={category.id}
                type="button"
                onClick={() => onCategoryChange(category.id)}
                aria-pressed={selected}
                style={{
                  borderRadius: 999,
                  border: selected ? "1px solid var(--brand-accent)" : "1px solid var(--border-soft)",
                  background: selected ? "var(--brand-accent)" : "var(--surface-muted)",
                  color: selected ? "white" : "var(--text-secondary)",
                  padding: "0.35rem 0.9rem",
                  fontWeight: 600,
                  cursor: "pointer",
                  transition: "var(--transition-base)"
                }}
              >
                {category.title}
              </button>
            );
          })}
        </div>
      </fieldset>
      <fieldset style={{ border: "none", padding: 0, margin: 0 }}>
        <legend style={{ fontSize: 13, fontWeight: 700, marginBottom: 8 }} id={sortGroupId}>
          Sort products
        </legend>
        <div role="radiogroup" aria-labelledby={sortGroupId} style={{ display: "flex", gap: "0.5rem", flexWrap: "wrap" }}>
          {[
            { label: "Featured", value: "featured" },
            { label: "Price low to high", value: "price-low" },
            { label: "Price high to low", value: "price-high" },
            { label: "Top rated", value: "rating" }
          ].map((option) => {
            const active = sort === option.value;
            return (
              <button
                key={option.value}
                type="button"
                role="radio"
                aria-checked={active}
                onClick={() => onSortChange(option.value as SortOption)}
                style={{
                  borderRadius: 10,
                  border: active ? "1px solid var(--brand-primary)" : "1px solid var(--border-soft)",
                  background: active ? "var(--surface)" : "transparent",
                  padding: "0.35rem 0.75rem",
                  fontSize: 13,
                  fontWeight: 600,
                  cursor: "pointer"
                }}
              >
                {option.label}
              </button>
            );
          })}
        </div>
      </fieldset>
    </section>
  );
}
