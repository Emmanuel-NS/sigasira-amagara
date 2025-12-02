import { Product } from "@/data/products";
import { Leaf, MapPin, Phone, ChevronDown, ChevronUp } from "lucide-react";
import { useId, useMemo, useState } from "react";
import { appConfig } from "@/config/appConfig";

interface ProductCardProps {
  product: Product;
  categoryTitle: string;
}

const priceFormatter = new Intl.NumberFormat("en-RW", {
  style: "currency",
  currency: "RWF",
  maximumFractionDigits: 0
});

function formatList(items: string[]): string {
  return items.join(" • ");
}

export function ProductCard({ product, categoryTitle }: ProductCardProps) {
  const headingId = useId();
  const statusId = useId();
  const priceId = useId();
  const detailsId = useId();
  const [showDetails, setShowDetails] = useState(false);
  const whatsappDigits = product.whatsappNumber.replace(/[^\d]/g, "");
  const message = encodeURIComponent(
    `${appConfig.business.orderGreeting}, I'd love to order ${product.name} (${categoryTitle}).`
  );
  const whatsappUrl = `https://wa.me/${whatsappDigits}?text=${message}`;
  const statusColor = useMemo(() => {
    if (product.status === "Available") return "var(--brand-primary)";
    if (product.status === "Low Stock") return "#c46b00";
    return "#6f7771";
  }, [product.status]);

  return (
    <article
      aria-labelledby={headingId}
      aria-describedby={`${statusId} ${priceId}`}
      style={{
        background: "var(--surface)",
        borderRadius: 24,
        padding: "1.5rem",
        border: "1px solid var(--border-strong)",
        boxShadow: "0 20px 35px rgba(5, 66, 34, 0.08)",
        display: "flex",
        flexDirection: "column",
        gap: "0.85rem",
        position: "relative",
        overflow: "hidden"
      }}
    >
      <div
        style={{
          position: "absolute",
          inset: "0",
          borderRadius: 24,
          border: "1px solid rgba(255,255,255,0.05)",
          pointerEvents: "none"
        }}
        aria-hidden="true"
      />
      <header style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <span
          style={{
            fontSize: 12,
            fontWeight: 600,
            color: "var(--brand-primary)",
            letterSpacing: 0.6,
            textTransform: "uppercase",
            padding: "0.2rem 0.8rem",
            borderRadius: 999,
            background: "var(--surface-muted)"
          }}
        >
          {categoryTitle}
        </span>
        <span
          id={statusId}
          style={{
            fontSize: 11,
            fontWeight: 700,
            color: statusColor,
            textTransform: "uppercase",
            border: `1px solid ${statusColor}`,
            borderRadius: 999,
            padding: "0.2rem 0.85rem"
          }}
        >
          {product.status}
        </span>
      </header>
      <h3 id={headingId} style={{ margin: 0 }}>
        {product.name}
      </h3>
      {product.image && (
        <div
          style={{
            borderRadius: 18,
            overflow: "hidden",
            border: "1px solid var(--border-soft)",
            background: "var(--surface-muted)",
            boxShadow: "inset 0 0 0 1px rgba(255,255,255,0.05)"
          }}
        >
          <img src={product.image} alt={product.name} style={{ width: "100%", height: 180, objectFit: "cover" }} />
        </div>
      )}
      <p style={{ margin: 0, color: "var(--text-secondary)" }}>{product.summary}</p>
      <div
        id={priceId}
        style={{
          fontWeight: 700,
          fontSize: 22,
          borderRadius: 18,
          padding: "0.85rem 1rem",
          background: "linear-gradient(120deg, rgba(12,95,57,0.12), rgba(255,255,255,0.05))",
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center"
        }}
      >
        <span>{priceFormatter.format(product.priceRwf)}</span>
        <span style={{ fontSize: 12, fontWeight: 500 }}>{product.packaging}</span>
      </div>
      <button
        type="button"
        onClick={() => setShowDetails((prev) => !prev)}
        aria-expanded={showDetails}
        aria-controls={detailsId}
        style={{
          borderRadius: 999,
          border: "1px solid var(--brand-primary)",
          background: showDetails ? "var(--brand-primary)" : "transparent",
          color: showDetails ? "white" : "var(--brand-primary)",
          padding: "0.55rem 1.1rem",
          fontWeight: 600,
          display: "inline-flex",
          alignItems: "center",
          gap: 6,
          alignSelf: "flex-start",
          transition: "all 0.2s ease"
        }}
      >
        {showDetails ? "Hide full info" : "View full info"}
        {showDetails ? <ChevronUp size={18} /> : <ChevronDown size={18} />}
      </button>
      {showDetails && (
        <div
          id={detailsId}
          style={{
            display: "flex",
            flexDirection: "column",
            gap: "0.75rem",
            borderRadius: 18,
            padding: "1rem",
            background: "rgba(7,42,26,0.06)",
            border: "1px solid rgba(7,42,26,0.12)"
          }}
        >
          <div style={{ display: "flex", flexDirection: "column", gap: 4 }}>
            <small style={{ color: "var(--text-secondary)" }}>
              Ingredients: <span>{formatList(product.ingredients)}</span>
            </small>
            <small style={{ color: "var(--text-secondary)" }}>
              Benefits: <span>{formatList(product.benefits)}</span>
            </small>
          </div>
          <div style={{ display: "flex", flexWrap: "wrap", gap: "0.75rem", fontSize: 13 }} role="list">
            <span role="listitem" style={{ display: "inline-flex", alignItems: "center", gap: 6 }}>
              <Leaf size={14} /> {product.origin}
            </span>
            <span role="listitem" style={{ display: "inline-flex", alignItems: "center", gap: 6 }}>
              <MapPin size={14} /> {product.leadTime}
            </span>
            <span role="listitem" style={{ display: "inline-flex", alignItems: "center", gap: 6 }}>
              Shelf life: {product.shelfLife}
            </span>
          </div>
        </div>
      )}
      <a
        href={whatsappUrl}
        target="_blank"
        rel="noreferrer"
        aria-label={`Order ${product.name} via WhatsApp`}
        style={{
          marginTop: "auto",
          borderRadius: 16,
          padding: "0.8rem 1.1rem",
          background: "var(--brand-primary)",
          color: "white",
          fontWeight: 600,
          textDecoration: "none",
          display: "inline-flex",
          alignItems: "center",
          justifyContent: "center",
          gap: 8
        }}
      >
        <Phone size={16} /> Order via WhatsApp
      </a>
    </article>
  );
}
