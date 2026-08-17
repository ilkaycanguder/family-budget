import { useEffect, useState } from "react";
import Layout from "../components/Layout";
import { httpClient } from "../api/httpClient";

interface Category {
  id: string;
  name: string;
  type: number;
}

const inputStyle = {
  padding: "9px 12px",
  border: "1px solid #e2e8f0",
  borderRadius: "8px",
  fontSize: "13px",
  color: "#0f172a",
  background: "#f8fafc",
  outline: "none",
};

export default function Categories() {
  const [categories, setCategories] = useState<Category[]>([]);
  const [loading, setLoading] = useState(true);
  const [name, setName] = useState("");
  const [type, setType] = useState("0");
  const [submitting, setSubmitting] = useState(false);

  const load = () => {
    setLoading(true);
    httpClient
      .get<Category[]>("/api/Categories")
      .then(setCategories)
      .finally(() => setLoading(false));
  };

  useEffect(() => {
    load();
  }, []);

  const handleAdd = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    try {
      await httpClient.post("/api/Categories", { name, type: parseInt(type) });
      setName("");
      load();
    } finally {
      setSubmitting(false);
    }
  };

  const incomeCategories = categories.filter((c) => c.type === 0);
  const expenseCategories = categories.filter((c) => c.type === 1);

  const CategoryList = ({
    items,
    color,
  }: {
    items: Category[];
    color: string;
  }) => (
    <div
      style={{
        background: "white",
        borderRadius: "12px",
        boxShadow: "0 1px 3px rgba(0,0,0,0.06)",
        overflow: "hidden",
      }}
    >
      {items.length === 0 ? (
        <p style={{ padding: "24px", color: "#94a3b8", fontSize: "13px" }}>
          Henüz kategori yok.
        </p>
      ) : (
        items.map((cat) => (
          <div
            key={cat.id}
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              padding: "12px 24px",
              borderBottom: "1px solid #f8fafc",
            }}
          >
            <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
              <div
                style={{
                  width: "8px",
                  height: "8px",
                  borderRadius: "50%",
                  background: color,
                }}
              />
              <span style={{ fontSize: "14px", color: "#0f172a" }}>
                {cat.name}
              </span>
            </div>
            <button
              onClick={() =>
                httpClient.delete(`/api/Categories/${cat.id}`).then(load)
              }
              style={{
                background: "none",
                color: "#94a3b8",
                border: "1px solid #e2e8f0",
                padding: "4px 12px",
                borderRadius: "6px",
                cursor: "pointer",
                fontSize: "12px",
              }}
            >
              Sil
            </button>
          </div>
        ))
      )}
    </div>
  );

  return (
    <Layout>
      <div style={{ marginBottom: "32px" }}>
        <p
          style={{
            fontSize: "12px",
            fontWeight: 600,
            color: "#94a3b8",
            textTransform: "uppercase",
            letterSpacing: "1px",
            marginBottom: "4px",
          }}
        >
          Yönetim
        </p>
        <h1
          style={{
            fontSize: "24px",
            fontWeight: 700,
            color: "#0f172a",
            letterSpacing: "-0.5px",
          }}
        >
          Kategoriler
        </h1>
      </div>

      <div
        style={{
          background: "white",
          borderRadius: "12px",
          padding: "24px",
          boxShadow: "0 1px 3px rgba(0,0,0,0.06)",
          marginBottom: "24px",
        }}
      >
        <h3
          style={{
            fontSize: "14px",
            fontWeight: 600,
            color: "#0f172a",
            marginBottom: "16px",
          }}
        >
          Yeni Kategori
        </h3>
        <form
          onSubmit={handleAdd}
          style={{ display: "flex", gap: "12px", alignItems: "flex-end" }}
        >
          <div style={{ flex: 1 }}>
            <label
              style={{
                display: "block",
                fontSize: "12px",
                fontWeight: 500,
                color: "#64748b",
                marginBottom: "6px",
              }}
            >
              Kategori Adı
            </label>
            <input
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder='Market, Maaş, Kira...'
              required
              style={{ ...inputStyle, width: "100%", boxSizing: "border-box" }}
            />
          </div>
          <div>
            <label
              style={{
                display: "block",
                fontSize: "12px",
                fontWeight: 500,
                color: "#64748b",
                marginBottom: "6px",
              }}
            >
              Tür
            </label>
            <select
              value={type}
              onChange={(e) => setType(e.target.value)}
              style={inputStyle}
            >
              <option value='0'>Gelir</option>
              <option value='1'>Gider</option>
            </select>
          </div>
          <button
            type='submit'
            disabled={submitting}
            style={{
              padding: "9px 20px",
              background: "#0f172a",
              color: "white",
              border: "none",
              borderRadius: "8px",
              fontSize: "13px",
              fontWeight: 600,
              cursor: "pointer",
            }}
          >
            + Ekle
          </button>
        </form>
      </div>

      <div
        style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "16px" }}
      >
        <div>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: "8px",
              marginBottom: "12px",
            }}
          >
            <div
              style={{
                width: "8px",
                height: "8px",
                borderRadius: "50%",
                background: "#22c55e",
              }}
            />
            <h3
              style={{
                fontSize: "13px",
                fontWeight: 600,
                color: "#64748b",
                textTransform: "uppercase",
                letterSpacing: "0.5px",
              }}
            >
              Gelir Kategorileri
            </h3>
            <span style={{ fontSize: "11px", color: "#94a3b8" }}>
              ({incomeCategories.length})
            </span>
          </div>
          {loading ? (
            <p style={{ color: "#94a3b8", fontSize: "13px" }}>Yükleniyor...</p>
          ) : (
            <CategoryList items={incomeCategories} color='#22c55e' />
          )}
        </div>
        <div>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: "8px",
              marginBottom: "12px",
            }}
          >
            <div
              style={{
                width: "8px",
                height: "8px",
                borderRadius: "50%",
                background: "#ef4444",
              }}
            />
            <h3
              style={{
                fontSize: "13px",
                fontWeight: 600,
                color: "#64748b",
                textTransform: "uppercase",
                letterSpacing: "0.5px",
              }}
            >
              Gider Kategorileri
            </h3>
            <span style={{ fontSize: "11px", color: "#94a3b8" }}>
              ({expenseCategories.length})
            </span>
          </div>
          {loading ? (
            <p style={{ color: "#94a3b8", fontSize: "13px" }}>Yükleniyor...</p>
          ) : (
            <CategoryList items={expenseCategories} color='#ef4444' />
          )}
        </div>
      </div>
    </Layout>
  );
}
