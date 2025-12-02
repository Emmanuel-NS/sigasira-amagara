import { useMemo } from "react";
import { useOperations } from "@/context/OperationsContext";

export default function AdminDashboard() {
  const { products, categories, communityStories, getCategoryTitle } = useOperations();

  const highlights = useMemo(
    () => [
      {
        label: "Active product SKUs",
        value: products.length.toString(),
        delta: `${products.filter((p) => p.status === "Available").length} ready now`
      },
      {
        label: "WhatsApp order lines",
        value: `${products.filter((p) => p.whatsappNumber).length}`,
        delta: `${products.filter((p) => p.leadTime.toLowerCase().includes("48") || p.leadTime.toLowerCase().includes("same")).length} fast lanes`
      },
      {
        label: "Community activations",
        value: communityStories.length.toString(),
        delta: `${categories.length} categories supporting`
      }
    ],
    [products, categories, communityStories]
  );

  const leadingProducts = useMemo(
    () =>
      [...products]
        .sort((a, b) => a.status.localeCompare(b.status))
        .slice(0, 4),
    [products]
  );

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: "1.5rem" }}>
      <section
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(180px, 1fr))",
          gap: "1rem"
        }}
      >
        {highlights.map((card) => (
          <article
            key={card.label}
            style={{
              borderRadius: 16,
              background: "var(--surface)",
              padding: "1rem",
              border: "1px solid var(--border-soft)",
              boxShadow: "var(--shadow-soft)"
            }}
          >
            <p style={{ margin: 0, fontSize: 12, color: "var(--text-secondary)", textTransform: "uppercase" }}>{card.label}</p>
            <h3 style={{ margin: "0.4rem 0" }}>{card.value}</h3>
            <span style={{ fontSize: 12, color: "var(--brand-green)", fontWeight: 600 }}>{card.delta}</span>
          </article>
        ))}
      </section>

      <section
        style={{
          background: "var(--surface)",
          borderRadius: 18,
          padding: "1rem",
          border: "1px solid var(--border-soft)",
          boxShadow: "var(--shadow-soft)"
        }}
      >
        <h2 style={{ marginTop: 0 }}>Top category momentum</h2>
        <table style={{ width: "100%", borderCollapse: "collapse" }}>
          <thead>
            <tr>
              <th style={{ textAlign: "left", padding: "0.5rem", borderBottom: "1px solid var(--border-soft)" }}>Product</th>
              <th style={{ textAlign: "left", padding: "0.5rem", borderBottom: "1px solid var(--border-soft)" }}>Category</th>
              <th style={{ textAlign: "left", padding: "0.5rem", borderBottom: "1px solid var(--border-soft)" }}>Status</th>
              <th style={{ textAlign: "left", padding: "0.5rem", borderBottom: "1px solid var(--border-soft)" }}>Lead time</th>
              <th style={{ textAlign: "left", padding: "0.5rem", borderBottom: "1px solid var(--border-soft)" }}>Price</th>
            </tr>
          </thead>
          <tbody>
            {leadingProducts.map((product) => (
              <tr key={product.id}>
                <td style={{ padding: "0.5rem", borderBottom: "1px solid var(--border-soft)" }}>{product.name}</td>
                <td style={{ padding: "0.5rem", borderBottom: "1px solid var(--border-soft)" }}>{getCategoryTitle(product.categoryId)}</td>
                <td style={{ padding: "0.5rem", borderBottom: "1px solid var(--border-soft)" }}>{product.status}</td>
                <td style={{ padding: "0.5rem", borderBottom: "1px solid var(--border-soft)" }}>{product.leadTime}</td>
                <td style={{ padding: "0.5rem", borderBottom: "1px solid var(--border-soft)" }}>
                  RWF {product.priceRwf.toLocaleString()}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </section>
    </div>
  );
}
