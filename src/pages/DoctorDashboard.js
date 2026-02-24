import { useNavigate } from "react-router-dom";

function DoctorDashboard() {
  const navigate = useNavigate();

  return (
    <div style={containerStyle}>
      
      {/* Sidebar */}
      <div style={sidebarStyle}>
        <h2 style={logoStyle}>Doctor Panel</h2>

        <ul style={menuList}>
          <li style={activeMenuItem}>🏠 Dashboard</li>
          <li style={menuItem}
          onClick={() => navigate("/doctor-appointments")}
>📅 Today's Appointments
</li>
          <li
  style={menuItem}
  onClick={() => navigate("/manage-availability")}
>
  🕒 Manage Availability
</li>
          <li
  style={menuItem}
  onClick={() => navigate("/patient-cases")}
>
  📁 Patient Cases
</li>
          <li
  style={menuItem}
  onClick={() => navigate("/update-records")}
>
  ✏ Update Records
</li>
        </ul>
      </div>

      {/* Main Content */}
      <div style={mainStyle}>

        {/* Header */}
        <div style={headerStyle}>
          <div>
            <h2 style={{ margin: 0 }}>Welcome Doctor 👨‍⚕</h2>
            <p style={{ margin: 0, color: "#666" }}>
              Manage your appointments and patient records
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
            <h4>Today's Appointments</h4>
            <p style={cardNumber}>0</p>
          </div>

          <div style={cardStyle}>
            <h4>Total Patients</h4>
            <p style={cardNumber}>0</p>
          </div>

          <div style={cardStyle}>
            <h4>Pending Cases</h4>
            <p style={cardNumber}>0</p>
          </div>

          <div style={cardStyle}>
            <h4>Available Slots</h4>
            <p style={cardNumber}>0</p>
          </div>
        </div>

        {/* Activity Section */}
        <div style={activityCard}>
          <h3>Recent Updates</h3>
          <p style={{ color: "#555" }}>
            No recent updates available.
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
  background: "linear-gradient(180deg, #198754, #0f5132)",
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
  color: "#198754"
};

const activityCard = {
  marginTop: "40px",
  backgroundColor: "white",
  padding: "25px",
  borderRadius: "12px",
  boxShadow: "0 4px 15px rgba(0,0,0,0.05)"
};

export default DoctorDashboard;