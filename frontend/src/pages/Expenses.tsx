import { useEffect, useState } from "react";
import Layout from "../components/Layout";
import { httpClient } from "../api/httpClient";

interface Expense {
  id: string;
  description: string;
  amount: number;
  date: string;
  categoryId?: string;
}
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

export default function Expenses() {
  const [expenses, setExpenses] = useState<Expense[]>([]);
  const [categories, setCategories] = useState<Category[]>([]);
  const [loading, setLoading] = useState(true);
  const [description, setDescription] = useState("");
  const [amount, setAmount] = useState("");
  const [date, setDate] = useState(new Date().toISOString().split("T")[0]);
  const [categoryId, setCategoryId] = useState("");
  const [submitting, setSubmitting] = useState(false);

  const load = () => {
    setLoading(true);
    Promise.all([
      httpClient.get<Expense[]>("/api/Expenses"),
      httpClient.get<Category[]>("/api/Categories"),
    ])
      .then(([exp, cats]) => {
        setExpenses(exp);
        setCategories(cats.filter((c) => c.type === 1));
      })
      .finally(() => setLoading(false));
  };

  useEffect(() => {
    load();
  }, []);

  const handleAdd = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    try {
      await httpClient.post("/api/Expenses", {
        description,
        amount: parseFloat(amount),
        date,
        categoryId: categoryId || null,
      });
      setDescription("");
      setAmount("");
      setCategoryId("");
      load();
    } finally {
      setSubmitting(false);
    }
  };

  const getCategoryName = (id?: string) =>
    categories.find((c) => c.id === id)?.name || "—";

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
          Finansal Takip
        </p>
        <h1
          style={{
            fontSize: "24px",
            fontWeight: 700,
            color: "#0f172a",
            letterSpacing: "-0.5px",
          }}
        >
          Giderler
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
          Yeni Gider Ekle
        </h3>
        <form
          onSubmit={handleAdd}
          style={{
            display: "flex",
            gap: "12px",
            flexWrap: "wrap",
            alignItems: "flex-end",
          }}
        >
          <div style={{ flex: 2, minWidth: "160px" }}>
            <label
              style={{
                display: "block",
                fontSize: "12px",
                fontWeight: 500,
                color: "#64748b",
                marginBottom: "6px",
              }}
            >
              Açıklama
            </label>
            <input
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder='Market, fatura...'
              required
              style={{ ...inputStyle, width: "100%", boxSizing: "border-box" }}
            />
          </div>
          <div style={{ width: "130px" }}>
            <label
              style={{
                display: "block",
                fontSize: "12px",
                fontWeight: 500,
                color: "#64748b",
                marginBottom: "6px",
              }}
            >
              Tutar (₺)
            </label>
            <input
              type='number'
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
              placeholder='0.00'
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
              Tarih
            </label>
            <input
              type='date'
              value={date}
              onChange={(e) => setDate(e.target.value)}
              required
              style={inputStyle}
            />
          </div>
          <div style={{ minWidth: "140px" }}>
            <label
              style={{
                display: "block",
                fontSize: "12px",
                fontWeight: 500,
                color: "#64748b",
                marginBottom: "6px",
              }}
            >
              Kategori
            </label>
            <select
              value={categoryId}
              onChange={(e) => setCategoryId(e.target.value)}
              style={{ ...inputStyle, width: "100%" }}
            >
              <option value=''>Seç</option>
              {categories.map((c) => (
                <option key={c.id} value={c.id}>
                  {c.name}
                </option>
              ))}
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
              whiteSpace: "nowrap",
            }}
          >
            + Ekle
          </button>
        </form>
      </div>

      <div
        style={{
          background: "white",
          borderRadius: "12px",
          boxShadow: "0 1px 3px rgba(0,0,0,0.06)",
          overflow: "hidden",
        }}
      >
        <div
          style={{
            padding: "16px 24px",
            borderBottom: "1px solid #f1f5f9",
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
          }}
        >
          <h3 style={{ fontSize: "14px", fontWeight: 600, color: "#0f172a" }}>
            Gider Kayıtları
          </h3>
          <span style={{ fontSize: "12px", color: "#94a3b8" }}>
            {expenses.length} kayıt
          </span>
        </div>
        {loading ? (
          <p style={{ padding: "24px", color: "#94a3b8", fontSize: "13px" }}>
            Yükleniyor...
          </p>
        ) : expenses.length === 0 ? (
          <p style={{ padding: "24px", color: "#94a3b8", fontSize: "13px" }}>
            Henüz gider kaydı yok.
          </p>
        ) : (
          expenses.map((expense) => (
            <div
              key={expense.id}
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                padding: "14px 24px",
                borderBottom: "1px solid #f8fafc",
              }}
            >
              <div>
                <p
                  style={{
                    fontSize: "14px",
                    fontWeight: 500,
                    color: "#0f172a",
                  }}
                >
                  {expense.description}
                </p>
                <p
                  style={{
                    fontSize: "12px",
                    color: "#94a3b8",
                    marginTop: "2px",
                  }}
                >
                  {new Date(expense.date).toLocaleDateString("tr-TR")}
                  {expense.categoryId && (
                    <span
                      style={{
                        marginLeft: "8px",
                        background: "#fef2f2",
                        color: "#dc2626",
                        padding: "1px 8px",
                        borderRadius: "20px",
                        fontSize: "11px",
                      }}
                    >
                      {getCategoryName(expense.categoryId)}
                    </span>
                  )}
                </p>
              </div>
              <div
                style={{ display: "flex", alignItems: "center", gap: "16px" }}
              >
                <span
                  style={{
                    fontSize: "15px",
                    fontWeight: 600,
                    color: "#dc2626",
                  }}
                >
                  -{expense.amount.toLocaleString("tr-TR")} ₺
                </span>
                <button
                  onClick={() =>
                    httpClient.delete(`/api/Expenses/${expense.id}`).then(load)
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
            </div>
          ))
        )}
      </div>
    </Layout>
  );
}
