import { useEffect, useState } from "react";
import Layout from "../components/Layout";
import { httpClient } from "../api/httpClient";

interface Bill {
  id: string;
  title: string;
  amount: number;
  dueDate: string;
  isPaid: boolean;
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

export default function Bills() {
  const [bills, setBills] = useState<Bill[]>([]);
  const [loading, setLoading] = useState(true);
  const [title, setTitle] = useState("");
  const [amount, setAmount] = useState("");
  const [dueDate, setDueDate] = useState(
    new Date().toISOString().split("T")[0],
  );
  const [submitting, setSubmitting] = useState(false);

  const load = () => {
    setLoading(true);
    httpClient
      .get<Bill[]>("/api/Bills")
      .then(setBills)
      .finally(() => setLoading(false));
  };

  useEffect(() => {
    load();
  }, []);

  const handleAdd = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    try {
      await httpClient.post("/api/Bills", {
        title,
        amount: parseFloat(amount),
        dueDate,
      });
      setTitle("");
      setAmount("");
      load();
    } finally {
      setSubmitting(false);
    }
  };

  const unpaid = bills.filter((b) => !b.isPaid);
  const paid = bills.filter((b) => b.isPaid);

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
          Faturalar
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
          Yeni Fatura Ekle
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
              Fatura Adı
            </label>
            <input
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder='Elektrik, internet...'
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
              Son Ödeme
            </label>
            <input
              type='date'
              value={dueDate}
              onChange={(e) => setDueDate(e.target.value)}
              required
              style={inputStyle}
            />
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
        style={{
          background: "white",
          borderRadius: "12px",
          boxShadow: "0 1px 3px rgba(0,0,0,0.06)",
          overflow: "hidden",
          marginBottom: "16px",
        }}
      >
        <div
          style={{
            padding: "16px 24px",
            borderBottom: "1px solid #f1f5f9",
            display: "flex",
            justifyContent: "space-between",
          }}
        >
          <h3 style={{ fontSize: "14px", fontWeight: 600, color: "#0f172a" }}>
            Bekleyen Faturalar
          </h3>
          <span style={{ fontSize: "12px", color: "#94a3b8" }}>
            {unpaid.length} fatura
          </span>
        </div>
        {loading ? (
          <p style={{ padding: "24px", color: "#94a3b8", fontSize: "13px" }}>
            Yükleniyor...
          </p>
        ) : unpaid.length === 0 ? (
          <p style={{ padding: "24px", color: "#94a3b8", fontSize: "13px" }}>
            Bekleyen fatura yok.
          </p>
        ) : (
          unpaid.map((bill) => (
            <div
              key={bill.id}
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
                  {bill.title}
                </p>
                <p
                  style={{
                    fontSize: "12px",
                    color: "#94a3b8",
                    marginTop: "2px",
                  }}
                >
                  Son ödeme:{" "}
                  {new Date(bill.dueDate).toLocaleDateString("tr-TR")}
                </p>
              </div>
              <div
                style={{ display: "flex", alignItems: "center", gap: "8px" }}
              >
                <span
                  style={{
                    fontSize: "15px",
                    fontWeight: 600,
                    color: "#0f172a",
                  }}
                >
                  {bill.amount.toLocaleString("tr-TR")} ₺
                </span>
                <button
                  onClick={() =>
                    httpClient.put(`/api/Bills/${bill.id}/pay`, {}).then(load)
                  }
                  style={{
                    background: "#f0fdf4",
                    color: "#16a34a",
                    border: "1px solid #bbf7d0",
                    padding: "4px 12px",
                    borderRadius: "6px",
                    cursor: "pointer",
                    fontSize: "12px",
                    fontWeight: 500,
                  }}
                >
                  Öde
                </button>
                <button
                  onClick={() =>
                    httpClient.delete(`/api/Bills/${bill.id}`).then(load)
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

      {paid.length > 0 && (
        <div
          style={{
            background: "white",
            borderRadius: "12px",
            boxShadow: "0 1px 3px rgba(0,0,0,0.06)",
            overflow: "hidden",
          }}
        >
          <div
            style={{ padding: "16px 24px", borderBottom: "1px solid #f1f5f9" }}
          >
            <h3 style={{ fontSize: "14px", fontWeight: 600, color: "#94a3b8" }}>
              Ödenen Faturalar
            </h3>
          </div>
          {paid.map((bill) => (
            <div
              key={bill.id}
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                padding: "14px 24px",
                borderBottom: "1px solid #f8fafc",
                opacity: 0.6,
              }}
            >
              <div>
                <p
                  style={{
                    fontSize: "14px",
                    fontWeight: 500,
                    color: "#0f172a",
                    textDecoration: "line-through",
                  }}
                >
                  {bill.title}
                </p>
                <p
                  style={{
                    fontSize: "12px",
                    color: "#94a3b8",
                    marginTop: "2px",
                  }}
                >
                  {new Date(bill.dueDate).toLocaleDateString("tr-TR")}
                </p>
              </div>
              <div
                style={{ display: "flex", alignItems: "center", gap: "8px" }}
              >
                <span
                  style={{
                    fontSize: "12px",
                    color: "#16a34a",
                    fontWeight: 500,
                  }}
                >
                  ✓ Ödendi
                </span>
                <span
                  style={{
                    fontSize: "15px",
                    fontWeight: 600,
                    color: "#94a3b8",
                  }}
                >
                  {bill.amount.toLocaleString("tr-TR")} ₺
                </span>
                <button
                  onClick={() =>
                    httpClient.delete(`/api/Bills/${bill.id}`).then(load)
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
          ))}
        </div>
      )}
    </Layout>
  );
}
