import { useEffect, useState } from "react";
import { getDashboard } from "../api/dashboardApi";
import Layout from "../components/Layout";

const Card = ({
  label,
  value,
  color,
  bg,
}: {
  label: string;
  value: number;
  color: string;
  bg: string;
}) => (
  <div
    style={{
      background: "white",
      borderRadius: "12px",
      padding: "24px",
      boxShadow: "0 1px 3px rgba(0,0,0,0.06)",
    }}
  >
    <p
      style={{
        fontSize: "12px",
        fontWeight: 600,
        color: "#94a3b8",
        textTransform: "uppercase",
        letterSpacing: "1px",
        marginBottom: "12px",
      }}
    >
      {label}
    </p>
    <p
      style={{
        fontSize: "28px",
        fontWeight: 700,
        color: "#0f172a",
        letterSpacing: "-0.5px",
      }}
    >
      {value?.toLocaleString("tr-TR", { minimumFractionDigits: 2 })}{" "}
      <span style={{ fontSize: "16px", color: "#94a3b8" }}>₺</span>
    </p>
    <div
      style={{
        marginTop: "12px",
        height: "3px",
        borderRadius: "2px",
        background: bg,
      }}
    >
      <div
        style={{
          width: "60%",
          height: "100%",
          borderRadius: "2px",
          background: color,
        }}
      />
    </div>
  </div>
);

export default function Dashboard() {
  const [data, setData] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const now = new Date();

  useEffect(() => {
    getDashboard(now.getMonth() + 1, now.getFullYear())
      .then(setData)
      .catch(() => setError("Veriler yüklenemedi."))
      .finally(() => setLoading(false));
  }, []);

  if (loading)
    return (
      <Layout>
        <div style={{ color: "#94a3b8", padding: "40px 0" }}>Yükleniyor...</div>
      </Layout>
    );
  if (error)
    return (
      <Layout>
        <div style={{ color: "#ef4444" }}>{error}</div>
      </Layout>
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
          {now.toLocaleString("tr-TR", { month: "long", year: "numeric" })}
        </p>
        <h1
          style={{
            fontSize: "24px",
            fontWeight: 700,
            color: "#0f172a",
            letterSpacing: "-0.5px",
          }}
        >
          Genel Bakış
        </h1>
      </div>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(3, 1fr)",
          gap: "16px",
          marginBottom: "32px",
        }}
      >
        <Card
          label='Toplam Gelir'
          value={data?.totalIncome}
          color='#22c55e'
          bg='#f0fdf4'
        />
        <Card
          label='Toplam Gider'
          value={data?.totalExpense}
          color='#ef4444'
          bg='#fef2f2'
        />
        <Card
          label='Net Bakiye'
          value={data?.remainingBalance}
          color='#3b82f6'
          bg='#eff6ff'
        />
      </div>

      <div
        style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "16px" }}
      >
        <div
          style={{
            background: "white",
            borderRadius: "12px",
            padding: "24px",
            boxShadow: "0 1px 3px rgba(0,0,0,0.06)",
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
            Harcama Trendleri
          </h3>
          {!data?.trends?.length ? (
            <p style={{ color: "#94a3b8", fontSize: "13px" }}>
              Henüz trend verisi yok.
            </p>
          ) : (
            data.trends.map((t: any) => (
              <div
                key={t.categoryId}
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  padding: "10px 0",
                  borderBottom: "1px solid #f1f5f9",
                }}
              >
                <div>
                  <p
                    style={{
                      fontSize: "13px",
                      fontWeight: 500,
                      color: "#0f172a",
                    }}
                  >
                    {t.categoryName}
                  </p>
                  <p
                    style={{
                      fontSize: "12px",
                      color: "#94a3b8",
                      marginTop: "2px",
                    }}
                  >
                    Son 3 ay
                  </p>
                </div>
                <span
                  style={{
                    fontSize: "13px",
                    fontWeight: 600,
                    color: "#ef4444",
                    background: "#fef2f2",
                    padding: "4px 10px",
                    borderRadius: "20px",
                  }}
                >
                  ↑ %{t.percentageChange?.toFixed(1)}
                </span>
              </div>
            ))
          )}
        </div>

        <div
          style={{
            background: "white",
            borderRadius: "12px",
            padding: "24px",
            boxShadow: "0 1px 3px rgba(0,0,0,0.06)",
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
            Uyarılar
          </h3>
          {!data?.warnings?.length ? (
            <p style={{ color: "#94a3b8", fontSize: "13px" }}>
              Aktif uyarı yok.
            </p>
          ) : (
            data.warnings.map((w: any, i: number) => (
              <div
                key={i}
                style={{
                  display: "flex",
                  gap: "12px",
                  padding: "10px 0",
                  borderBottom: "1px solid #f1f5f9",
                }}
              >
                <span style={{ fontSize: "16px" }}>
                  {w.severity === "Critical" ? "🔴" : "🟡"}
                </span>
                <p
                  style={{
                    fontSize: "13px",
                    color: "#374151",
                    lineHeight: "1.5",
                  }}
                >
                  {w.message}
                </p>
              </div>
            ))
          )}
        </div>
      </div>
    </Layout>
  );
}
