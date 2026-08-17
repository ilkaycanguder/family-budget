import { useNavigate, useLocation } from "react-router-dom";

const navItems = [
  { path: "/", label: "Dashboard", icon: "▦" },
  { path: "/incomes", label: "Gelirler", icon: "↑" },
  { path: "/expenses", label: "Giderler", icon: "↓" },
  { path: "/bills", label: "Faturalar", icon: "◈" },
  { path: "/categories", label: "Kategoriler", icon: "◉" },
];

export default function Layout({ children }: { children: React.ReactNode }) {
  const navigate = useNavigate();
  const location = useLocation();

  const logout = () => {
    localStorage.removeItem("token");
    navigate("/login");
  };

  return (
    <div
      style={{
        display: "flex",
        minHeight: "100vh",
        background: "#f8fafc",
        fontFamily: "'Inter', -apple-system, sans-serif",
      }}
    >
      {/* Sidebar */}
      <aside
        style={{
          width: "240px",
          background: "#0f172a",
          display: "flex",
          flexDirection: "column",
          padding: "0",
          position: "fixed",
          height: "100vh",
        }}
      >
        <div
          style={{
            padding: "28px 24px 20px",
            borderBottom: "1px solid #1e293b",
          }}
        >
          <p
            style={{
              color: "#64748b",
              fontSize: "11px",
              fontWeight: 600,
              letterSpacing: "1.5px",
              textTransform: "uppercase",
              marginBottom: "4px",
            }}
          >
            FamilyBudget
          </p>
          <p
            style={{
              color: "#f1f5f9",
              fontSize: "18px",
              fontWeight: 700,
              letterSpacing: "-0.3px",
            }}
          >
            AI
          </p>
        </div>
        <nav style={{ flex: 1, padding: "16px 12px" }}>
          {navItems.map((item) => {
            const active = location.pathname === item.path;
            return (
              <button
                key={item.path}
                onClick={() => navigate(item.path)}
                style={{
                  width: "100%",
                  display: "flex",
                  alignItems: "center",
                  gap: "12px",
                  padding: "10px 12px",
                  marginBottom: "2px",
                  borderRadius: "8px",
                  background: active ? "#1e293b" : "transparent",
                  color: active ? "#f1f5f9" : "#64748b",
                  border: "none",
                  cursor: "pointer",
                  fontSize: "14px",
                  fontWeight: active ? 600 : 400,
                  textAlign: "left",
                  transition: "all 0.15s",
                }}
              >
                <span
                  style={{
                    fontSize: "16px",
                    width: "20px",
                    textAlign: "center",
                  }}
                >
                  {item.icon}
                </span>
                {item.label}
                {active && (
                  <span
                    style={{
                      marginLeft: "auto",
                      width: "4px",
                      height: "4px",
                      borderRadius: "50%",
                      background: "#3b82f6",
                    }}
                  />
                )}
              </button>
            );
          })}
        </nav>
        <div style={{ padding: "16px 12px", borderTop: "1px solid #1e293b" }}>
          <button
            onClick={logout}
            style={{
              width: "100%",
              padding: "10px 12px",
              background: "transparent",
              color: "#64748b",
              border: "1px solid #1e293b",
              borderRadius: "8px",
              cursor: "pointer",
              fontSize: "14px",
              display: "flex",
              alignItems: "center",
              gap: "8px",
            }}
          >
            <span>⎋</span> Çıkış Yap
          </button>
        </div>
      </aside>

      {/* Main */}
      <main
        style={{
          marginLeft: "240px",
          flex: 1,
          padding: "32px 40px",
          maxWidth: "1200px",
        }}
      >
        {children}
      </main>
    </div>
  );
}
