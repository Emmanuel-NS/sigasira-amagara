import { useId, useMemo, useState } from "react";
import { MarketToolbar, SortOption } from "@/components/MarketToolbar";
import { ProductCard } from "@/components/ProductCard";
import { useOperations } from "@/context/OperationsContext";
import { Product } from "@/data/products";

export default function Marketplace() {
  const { products, categories, getCategoryTitle } = useOperations();
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("all");
  const [sort, setSort] = useState<SortOption>("featured");
  const resultsMessageId = useId();

  const filteredProducts = useMemo(() => {
    const query = search.toLowerCase();
    const sorters: Record<SortOption, (a: Product, b: Product) => number> = {
      featured: (a, b) => (a.status === "Available" ? -1 : 1) - (b.status === "Available" ? -1 : 1),
      "price-low": (a, b) => a.priceRwf - b.priceRwf,
      "price-high": (a, b) => b.priceRwf - a.priceRwf,
      rating: (a, b) => a.name.localeCompare(b.name)
    };

    return products
      .filter((product) => {
        const inCategory = category === "all" || product.categoryId === category;
        const searchableChunks = [product.name, product.summary, ...product.ingredients, ...product.benefits].join(" ");
        const matchesSearch = searchableChunks.toLowerCase().includes(query);
        return inCategory && matchesSearch;
      })
      .sort(sorters[sort]);
  }, [products, category, search, sort]);

  const heroHighlights = [
    { label: "Live products", value: filteredProducts.length.toString() },
    { label: "Active categories", value: categories.length.toString() },
    { label: "Sort options", value: "4" }
  ];

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: "2rem" }}>
      <section
        style={{
          borderRadius: 32,
          padding: "2.5rem",
          background: "linear-gradient(135deg, rgba(7,51,32,0.92), rgba(20,93,59,0.75))",
          color: "white",
          boxShadow: "0 35px 60px rgba(0,0,0,0.25)",
          position: "relative",
          overflow: "hidden"
        }}
      >
        <div style={{ position: "absolute", inset: 0, background: "radial-gradient(circle at 10% 20%, rgba(255,255,255,0.18), transparent 50%)" }} aria-hidden="true" />
        <div style={{ position: "relative", display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))", gap: "1.75rem" }}>
          <div>
            <p style={{ textTransform: "uppercase", letterSpacing: 1, fontWeight: 700, margin: 0 }}>Marketplace</p>
            <h1 style={{ margin: "0.4rem 0" }}>Shop categories curated by nutrition coaches.</h1>
            <p style={{ margin: 0, color: "rgba(255,255,255,0.85)", maxWidth: 560 }}>
              Filter by product family or mood. Admins can enrich this catalog in the dedicated console.
            </p>
          </div>
          <div style={{ display: "flex", gap: "1rem", flexWrap: "wrap" }}>
            {heroHighlights.map((item) => (
              <article
                key={item.label}
                style={{
                  flex: "1 1 140px",
                  borderRadius: 20,
                  padding: "1rem 1.25rem",
                  background: "rgba(0,0,0,0.25)",
                  border: "1px solid rgba(255,255,255,0.2)"
                }}
              >
                <p style={{ margin: 0, fontSize: 13, textTransform: "uppercase", letterSpacing: 0.6, color: "rgba(255,255,255,0.75)" }}>
                  {item.label}
                </p>
                <p style={{ margin: 0, fontSize: 32, fontWeight: 700 }}>{item.value}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section
        style={{
          borderRadius: 28,
          padding: "1.5rem",
          background: "var(--surface)",
          border: "1px solid var(--border-strong)",
          boxShadow: "0 25px 45px rgba(5,25,17,0.08)"
        }}
      >
        <MarketToolbar
          search={search}
          onSearchChange={setSearch}
          categories={categories.map(({ id, title }) => ({ id, title }))}
          activeCategory={category}
          onCategoryChange={setCategory}
          sort={sort}
          onSortChange={setSort}
        />
        <p id={resultsMessageId} style={{ fontSize: 13, color: "var(--text-secondary)", marginTop: "0.75rem" }} aria-live="polite">
          Showing {filteredProducts.length} product{filteredProducts.length === 1 ? "" : "s"} · {category === "all" ? "All categories" : getCategoryTitle(category)}
        </p>
      </section>

      <section
        style={{
          background: "var(--surface)",
          borderRadius: 32,
          padding: "2rem",
          border: "1px solid var(--border-soft)",
          boxShadow: "0 35px 50px rgba(4,34,22,0.08)"
        }}
      >
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))",
            gap: "1.25rem"
          }}
        >
          {filteredProducts.map((product) => (
            <ProductCard key={product.id} product={product} categoryTitle={getCategoryTitle(product.categoryId)} />
          ))}
        </div>
      </section>
    </div>
  );
}
