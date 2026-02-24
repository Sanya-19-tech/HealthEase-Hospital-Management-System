import { useNavigate } from "react-router-dom";

function AdminDashboard() {
  const navigate = useNavigate();

  return (
    <div style={containerStyle}>
      
      {/* Sidebar */}
      <div style={sidebarStyle}>
        <h2 style={logoStyle}>Admin Panel</h2>

        <ul style={menuList}>
          <li style={activeMenuItem}>🏠 Dashboard</li>
          <li
  style={menuItem}
  onClick={() => navigate("/manage-doctors")}
>👨‍⚕ Manage Doctors
</li>
          <li
  style={menuItem}
  onClick={() => navigate("/admin-appointments")}
>📅 Appointments
</li>
          <li
  style={menuItem}
  onClick={() => navigate("/admin-medical-cases")}
>📁 Medical Cases
</li>
          <li
  style={menuItem}
  onClick={() => navigate("/hospital-profile")}
>🏥 Hospital Profile
</li>
        </ul>
      </div>

      {/* Main Content */}
      <div style={mainStyle}>

        {/* Header */}
        <div style={headerStyle}>
          <div>
            <h2 style={{ margin: 0 }}>Welcome Admin 👩‍💼</h2>
            <p style={{ margin: 0, color: "#666" }}>
              Monitor and manage hospital operations
            </p>
          </div>

          <button
            onClick={() => navigate("/")}
            style={logoutButton}
          >
            Logout
          </button>
        </div>

        {/* Stats Grid */}
        <div style={gridStyle}>
          <div style={cardStyle}>
            <h4>Total Doctors</h4>
            <p style={cardNumber}>0</p>
          </div>

          <div style={cardStyle}>
            <h4>Total Patients</h4>
            <p style={cardNumber}>0</p>
          </div>

          <div style={cardStyle}>
            <h4>Total Appointments</h4>
            <p style={cardNumber}>0</p>
          </div>

          <div style={cardStyle}>
            <h4>Active Cases</h4>
            <p style={cardNumber}>0</p>
          </div>
        </div>

        {/* Management Overview Section */}
        <div style={overviewCard}>
          <h3>System Overview</h3>
          <p style={{ color: "#555" }}>
            Manage doctor availability, monitor appointments, and track hospital
            performance from this dashboard.
          </p>
        </div>

      </div>
    </div>
  );
}

/* ================= STYLES ================= */

const containerStyle = {
  display: "flex",
  minHeight: "100vh",
  backgroundColor: "#f4f7fc",
  fontFamily: "Segoe UI, sans-serif"
};

const sidebarStyle = {
  width: "260px",
  background: "linear-gradient(180deg, #6f42c1, #4b2e83)",
  color: "white",
  padding: "30px 20px"
};

const logoStyle = {
  textAlign: "center",
  marginBottom: "40px"
};

const menuList = {
  listStyle: "none",
  padding: 0
};

const menuItem = {
  padding: "12px 15px",
  marginBottom: "10px",
  borderRadius: "8px",
  cursor: "pointer"
};

const activeMenuItem = {
  ...menuItem,
  backgroundColor: "rgba(255,255,255,0.2)"
};

const mainStyle = {
  flex: 1,
  padding: "40px"
};

const headerStyle = {
  backgroundColor: "white",
  padding: "20px 30px",
  borderRadius: "12px",
  display: "flex",
  justifyContent: "space-between",
  alignItems: "center",
  boxShadow: "0 4px 15px rgba(0,0,0,0.05)",
  marginBottom: "30px"
};

const logoutButton = {
  backgroundColor: "#dc3545",
  color: "white",
  border: "none",
  padding: "10px 18px",
  borderRadius: "8px",
  cursor: "pointer",
  fontWeight: "bold"
};

const gridStyle = {
  display: "grid",
  gridTemplateColumns: "repeat(4, 1fr)",
  gap: "20px"
};

const cardStyle = {
  backgroundColor: "white",
  padding: "25px",
  borderRadius: "12px",
  boxShadow: "0 4px 15px rgba(0,0,0,0.05)"
};

const cardNumber = {
  fontSize: "26px",
  fontWeight: "bold",
  marginTop: "10px",
  color: "#6f42c1"
};

const overviewCard = {
  marginTop: "40px",
  backgroundColor: "white",
  padding: "25px",
  borderRadius: "12px",
  boxShadow: "0 4px 15px rgba(0,0,0,0.05)"
};

export default AdminDashboard;
