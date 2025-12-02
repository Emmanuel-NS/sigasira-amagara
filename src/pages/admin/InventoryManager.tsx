import { CSSProperties, FormEvent, useEffect, useMemo, useState } from "react";
import { useOperations } from "@/context/OperationsContext";
import { ProductCategory, StockStatus } from "@/data/products";

type CategoryDraft = Omit<ProductCategory, "id">;

type ProductDraft = {
  name: string;
  categoryId: string;
  summary: string;
  packaging: string;
  priceRwf: string;
  whatsappNumber: string;
  leadTime: string;
  shelfLife: string;
  status: StockStatus;
  origin: string;
  image: string;
  ingredients: string;
  benefits: string;
};

const defaultCategoryDraft: CategoryDraft = {
  title: "",
  tagline: "",
  focus: "",
  pickupWindow: ""
};

const defaultProductDraft = (categoryId = ""): ProductDraft => ({
  name: "",
  categoryId,
  summary: "",
  packaging: "",
  priceRwf: "",
  whatsappNumber: "+250784263916",
  leadTime: "Same day",
  shelfLife: "",
  status: "Available",
  origin: "",
  image: "/assets/custom-product.svg",
  ingredients: "",
  benefits: ""
});

export default function InventoryManager() {
  const { categories, products, addCategory, addProduct } = useOperations();
  const [categoryDraft, setCategoryDraft] = useState<CategoryDraft>(defaultCategoryDraft);
  const [productDraft, setProductDraft] = useState<ProductDraft>(() => defaultProductDraft(categories[0]?.id));

  useEffect(() => {
    if (!productDraft.categoryId && categories[0]) {
      setProductDraft((draft) => ({ ...draft, categoryId: categories[0].id }));
    }
  }, [categories, productDraft.categoryId]);

  function handleCategorySubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!categoryDraft.title.trim()) return;
    addCategory(categoryDraft);
    setCategoryDraft(defaultCategoryDraft);
  }

  function handleProductSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!productDraft.name.trim() || !productDraft.categoryId) return;

    addProduct({
      name: productDraft.name.trim(),
      categoryId: productDraft.categoryId,
      summary: productDraft.summary.trim() || "Pending summary",
      packaging: productDraft.packaging.trim() || "Custom packaging",
      ingredients: productDraft.ingredients.split(",").map((item) => item.trim()).filter(Boolean),
      benefits: productDraft.benefits.split(",").map((item) => item.trim()).filter(Boolean),
      priceRwf: Number(productDraft.priceRwf) || 0,
      whatsappNumber: productDraft.whatsappNumber.trim(),
      leadTime: productDraft.leadTime.trim(),
      shelfLife: productDraft.shelfLife.trim() || "",
      status: productDraft.status,
      origin: productDraft.origin.trim() || "Kigali flagship studio",
      image: productDraft.image.trim() || "/assets/custom-product.svg"
    });

    setProductDraft(defaultProductDraft(productDraft.categoryId));
  }

  const recentProducts = useMemo(() => products.slice(-5).reverse(), [products]);

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: "1.5rem" }}>
      <section style={sectionStyle}>
        <header style={sectionHeaderStyle}>
          <div>
            <p style={eyebrow}>Categories</p>
            <h2 style={{ margin: 0 }}>Add & describe product families</h2>
          </div>
        </header>
        <div style={gridTwoCols}>
          <form onSubmit={handleCategorySubmit} style={formStyle}>
            <label style={labelStyle}>
              Category title
              <input
                value={categoryDraft.title}
                onChange={(event) => setCategoryDraft((draft) => ({ ...draft, title: event.target.value }))}
                style={inputStyle}
                placeholder="Herbal Hydration"
                required
              />
            </label>
            <label style={labelStyle}>
              Tagline
              <input
                value={categoryDraft.tagline}
                onChange={(event) => setCategoryDraft((draft) => ({ ...draft, tagline: event.target.value }))}
                style={inputStyle}
                placeholder="Loose-leaf adaptogenic teas"
              />
            </label>
            <label style={labelStyle}>
              Focus
              <textarea
                value={categoryDraft.focus}
                onChange={(event) => setCategoryDraft((draft) => ({ ...draft, focus: event.target.value }))}
                style={{ ...inputStyle, minHeight: 72 }}
                placeholder="Describe who benefits from this range"
              />
            </label>
            <label style={labelStyle}>
              Pickup or fulfillment window
              <input
                value={categoryDraft.pickupWindow}
                onChange={(event) => setCategoryDraft((draft) => ({ ...draft, pickupWindow: event.target.value }))}
                style={inputStyle}
                placeholder="Sun-dried weekly"
              />
            </label>
            <button type="submit" style={ctaButton}>Save category</button>
          </form>
          <div>
            <h3 style={{ marginTop: 0 }}>Preview</h3>
            <ul style={{ listStyle: "none", padding: 0, margin: 0, display: "flex", flexDirection: "column", gap: 12 }}>
              {categories.map((category) => (
                <li
                  key={category.id}
                  style={{
                    padding: "0.9rem",
                    borderRadius: 14,
                    border: "1px solid var(--border-soft)",
                    background: "var(--surface-muted)"
                  }}
                >
                  <strong>{category.title}</strong>
                  <p style={{ margin: 0 }}>{category.tagline}</p>
                  <small style={{ color: "var(--text-secondary)" }}>{category.pickupWindow || category.focus}</small>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section style={sectionStyle}>
        <header style={sectionHeaderStyle}>
          <div>
            <p style={eyebrow}>Products</p>
            <h2 style={{ margin: 0 }}>Quick add spotlight products</h2>
          </div>
        </header>
        <div style={gridTwoCols}>
          <form onSubmit={handleProductSubmit} style={formStyle}>
            <label style={labelStyle}>
              Product name
              <input
                value={productDraft.name}
                onChange={(event) => setProductDraft((draft) => ({ ...draft, name: event.target.value }))}
                style={inputStyle}
                required
              />
            </label>
            <label style={labelStyle}>
              Category
              <select
                value={productDraft.categoryId}
                onChange={(event) => setProductDraft((draft) => ({ ...draft, categoryId: event.target.value }))}
                style={inputStyle}
              >
                {categories.map((category) => (
                  <option key={category.id} value={category.id}>
                    {category.title}
                  </option>
                ))}
              </select>
            </label>
            <label style={labelStyle}>
              Summary
              <textarea
                value={productDraft.summary}
                onChange={(event) => setProductDraft((draft) => ({ ...draft, summary: event.target.value }))}
                style={{ ...inputStyle, minHeight: 80 }}
                placeholder="One line explaining the product impact"
              />
            </label>
            <label style={labelStyle}>
              Packaging
              <input
                value={productDraft.packaging}
                onChange={(event) => setProductDraft((draft) => ({ ...draft, packaging: event.target.value }))}
                style={inputStyle}
                placeholder="350ml glass bottle"
              />
            </label>
            <label style={labelStyle}>
              Price (RWF)
              <input
                type="number"
                min="0"
                step="100"
                value={productDraft.priceRwf}
                onChange={(event) => setProductDraft((draft) => ({ ...draft, priceRwf: event.target.value }))}
                style={inputStyle}
                required
              />
            </label>
            <label style={labelStyle}>
              WhatsApp order line
              <input
                value={productDraft.whatsappNumber}
                onChange={(event) => setProductDraft((draft) => ({ ...draft, whatsappNumber: event.target.value }))}
                style={inputStyle}
                placeholder="+2507..."
              />
            </label>
            <label style={labelStyle}>
              Lead time
              <input
                value={productDraft.leadTime}
                onChange={(event) => setProductDraft((draft) => ({ ...draft, leadTime: event.target.value }))}
                style={inputStyle}
                placeholder="Same day for Kigali"
              />
            </label>
            <label style={labelStyle}>
              Shelf life
              <input
                value={productDraft.shelfLife}
                onChange={(event) => setProductDraft((draft) => ({ ...draft, shelfLife: event.target.value }))}
                style={inputStyle}
                placeholder="48h chilled"
              />
            </label>
            <label style={labelStyle}>
              Origin
              <input
                value={productDraft.origin}
                onChange={(event) => setProductDraft((draft) => ({ ...draft, origin: event.target.value }))}
                style={inputStyle}
                placeholder="Kigali flagship studio"
              />
            </label>
            <label style={labelStyle}>
              Ingredients (comma separated)
              <input
                value={productDraft.ingredients}
                onChange={(event) => setProductDraft((draft) => ({ ...draft, ingredients: event.target.value }))}
                style={inputStyle}
              />
            </label>
            <label style={labelStyle}>
              Benefits (comma separated)
              <input
                value={productDraft.benefits}
                onChange={(event) => setProductDraft((draft) => ({ ...draft, benefits: event.target.value }))}
                style={inputStyle}
              />
            </label>
            <label style={labelStyle}>
              Image path
              <input
                value={productDraft.image}
                onChange={(event) => setProductDraft((draft) => ({ ...draft, image: event.target.value }))}
                style={inputStyle}
              />
            </label>
            <label style={labelStyle}>
              Availability
              <select
                value={productDraft.status}
                onChange={(event) =>
                  setProductDraft((draft) => ({ ...draft, status: event.target.value as StockStatus }))
                }
                style={inputStyle}
              >
                <option value="Available">Available</option>
                <option value="Low Stock">Low Stock</option>
                <option value="Pre-order">Pre-order</option>
              </select>
            </label>
            <button type="submit" style={ctaButton}>Add product</button>
          </form>
          <div>
            <h3 style={{ marginTop: 0 }}>Launch queue</h3>
            {recentProducts.length === 0 && (
              <p style={{ color: "var(--text-secondary)" }}>Everything you add will appear here and on the marketplace instantly.</p>
            )}
            <ul style={{ listStyle: "none", padding: 0, margin: 0, display: "flex", flexDirection: "column", gap: 12 }}>
              {recentProducts.map((product) => (
                <li
                  key={product.id}
                  style={{
                    padding: "0.9rem",
                    borderRadius: 14,
                    border: "1px solid var(--border-soft)",
                    background: "var(--surface)"
                  }}
                >
                  <strong>{product.name}</strong>
                  <p style={{ margin: 0 }}>Category: {categories.find((c) => c.id === product.categoryId)?.title}</p>
                  <p style={{ margin: 0 }}>Price: RWF {product.priceRwf.toLocaleString()}</p>
                  <p style={{ margin: 0 }}>Lead time: {product.leadTime}</p>
                  <p style={{ margin: 0 }}>WhatsApp: {product.whatsappNumber}</p>
                  <p style={{ margin: 0, color: "var(--text-secondary)" }}>Status: {product.status}</p>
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
  background: "var(--brand-green)",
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
