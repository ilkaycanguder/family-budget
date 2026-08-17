import { useEffect, useState } from "react";
import { getDashboard } from "../api/dashboardApi";
import Layout from "../components/Layout";

const Card = ({
  label,
  value,
  color,
  bg,
  suffix = "₺",
}: {
  label: string;
  value: number;
  color: string;
  bg: string;
  suffix?: string;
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
      {value.toLocaleString("tr-TR", {
        minimumFractionDigits: suffix === "₺" ? 2 : 1,
        maximumFractionDigits: suffix === "₺" ? 2 : 1,
      })}{" "}
      <span
        style={{
          fontSize: "16px",
          color: "#94a3b8",
        }}
      >
        {suffix}
      </span>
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
          width: `${Math.min(Math.max(value, 0), 100)}%`,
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

  if (loading) {
    return (
      <Layout>
        <div
          style={{
            color: "#94a3b8",
            padding: "40px 0",
          }}
        >
          Yükleniyor...
        </div>
      </Layout>
    );
  }

  if (error) {
    return (
      <Layout>
        <div style={{ color: "#ef4444" }}>{error}</div>
      </Layout>
    );
  }

  const totalIncome = data?.totalIncome ?? 0;
  const totalExpense = data?.totalExpense ?? 0;
  const remainingBalance = data?.remainingBalance ?? 0;

  const savingRate =
    totalIncome > 0 ? (remainingBalance / totalIncome) * 100 : 0;

  const expenseRate = totalIncome > 0 ? (totalExpense / totalIncome) * 100 : 0;

  return (
    <Layout>
      {/* HEADER */}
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
          {now.toLocaleString("tr-TR", {
            month: "long",
            year: "numeric",
          })}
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

      {/* SUMMARY CARDS */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(4, 1fr)",
          gap: "16px",
          marginBottom: "32px",
        }}
      >
        <Card
          label='Toplam Gelir'
          value={totalIncome}
          color='#22c55e'
          bg='#f0fdf4'
        />

        <Card
          label='Toplam Gider'
          value={totalExpense}
          color='#ef4444'
          bg='#fef2f2'
        />

        <Card
          label='Net Bakiye'
          value={remainingBalance}
          color='#3b82f6'
          bg='#eff6ff'
        />

        <Card
          label='Tasarruf Oranı'
          value={savingRate}
          color='#8b5cf6'
          bg='#f5f3ff'
          suffix='%'
        />
      </div>

      {/* EXPENSE RATE INFO */}
      <div
        style={{
          background: "white",
          borderRadius: "12px",
          padding: "20px 24px",
          marginBottom: "16px",
          boxShadow: "0 1px 3px rgba(0,0,0,0.06)",
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
        }}
      >
        <div>
          <p
            style={{
              fontSize: "12px",
              fontWeight: 600,
              color: "#94a3b8",
              textTransform: "uppercase",
              letterSpacing: "1px",
              marginBottom: "6px",
            }}
          >
            Gelir Kullanım Oranı
          </p>

          <p
            style={{
              fontSize: "14px",
              color: "#475569",
            }}
          >
            Gelirinizin <strong>{expenseRate.toFixed(1)}%</strong>'i bu ay
            harcandı.
          </p>
        </div>

        <div
          style={{
            width: "180px",
            height: "8px",
            background: "#f1f5f9",
            borderRadius: "10px",
            overflow: "hidden",
          }}
        >
          <div
            style={{
              width: `${Math.min(Math.max(expenseRate, 0), 100)}%`,
              height: "100%",
              background: "#ef4444",
              borderRadius: "10px",
            }}
          />
        </div>
      </div>
      {/* CATEGORY SPENDING */}
      <div
        style={{
          background: "white",
          borderRadius: "12px",
          padding: "24px",
          marginBottom: "16px",
          boxShadow: "0 1px 3px rgba(0,0,0,0.06)",
        }}
      >
        <h3
          style={{
            fontSize: "14px",
            fontWeight: 600,
            color: "#0f172a",
            marginBottom: "20px",
          }}
        >
          Bu Ay Harcama Dağılımı
        </h3>

        {!data?.categorySpending?.length ? (
          <p
            style={{
              color: "#94a3b8",
              fontSize: "13px",
            }}
          >
            Bu ay kategori bazlı harcama bulunmuyor.
          </p>
        ) : (
          data.categorySpending.map((item: any) => (
            <div
              key={item.categoryId}
              style={{
                marginBottom: "16px",
              }}
            >
              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  marginBottom: "6px",
                }}
              >
                <span
                  style={{
                    fontSize: "13px",
                    fontWeight: 500,
                    color: "#334155",
                  }}
                >
                  {item.categoryName}
                </span>

                <span
                  style={{
                    fontSize: "13px",
                    fontWeight: 600,
                    color: "#0f172a",
                  }}
                >
                  {item.amount.toLocaleString("tr-TR", {
                    minimumFractionDigits: 2,
                  })}{" "}
                  ₺
                  <span
                    style={{
                      color: "#94a3b8",
                      fontWeight: 500,
                      marginLeft: "6px",
                    }}
                  >
                    %{item.percentage.toFixed(1)}
                  </span>
                </span>
              </div>

              <div
                style={{
                  width: "100%",
                  height: "8px",
                  background: "#f1f5f9",
                  borderRadius: "10px",
                  overflow: "hidden",
                }}
              >
                <div
                  style={{
                    width: `${Math.min(item.percentage, 100)}%`,
                    height: "100%",
                    background: "#3b82f6",
                    borderRadius: "10px",
                  }}
                />
              </div>
            </div>
          ))
        )}
      </div>
      {/* BOTTOM SECTION */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "1fr 1fr",
          gap: "16px",
        }}
      >
        {/* TRENDS */}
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
            <p
              style={{
                color: "#94a3b8",
                fontSize: "13px",
              }}
            >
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

        {/* WARNINGS */}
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
            <p
              style={{
                color: "#94a3b8",
                fontSize: "13px",
              }}
            >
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
