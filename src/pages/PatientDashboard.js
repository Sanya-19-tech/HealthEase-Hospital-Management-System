import { useNavigate } from "react-router-dom";

function PatientDashboard() {
  const navigate = useNavigate();

  return (
    <div style={containerStyle}>
      
      {/* Sidebar */}
      <div style={sidebarStyle}>
        <h2 style={logoStyle}>HealthEase</h2>

        <ul style={menuList}>
          <li style={activeMenuItem}>🏠 Dashboard</li>
          <li onClick={() => navigate("/hospitals")}
          style={menuItem}
>🏥 Hospitals
</li>
          <li style={menuItem}
        onClick={() => navigate("/doctor-availability")}
>🩺 Doctor Availability
</li>
          <li style={menuItem}
          onClick={() => navigate("/book-appointment")}
>📅 Book Appointment
</li>
          <li style={menuItem} onClick={() => navigate("/upload-report")}>
            📄 Upload Report
          </li>
          <li style={menuItem} onClick={() => navigate("/chatbot")}>
            🤖 AI Chatbot
          </li>
        </ul>
      </div>

      {/* Main Area */}
      <div style={mainStyle}>
        
        {/* Top Header */}
        <div style={headerStyle}>
          <div>
            <h2 style={{ margin: 0 }}>Welcome Back 👋</h2>
            <p style={{ margin: 0, color: "#666" }}>
              Here’s your healthcare overview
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
            <h4>Total Appointments</h4>
            <p style={cardNumber}>0</p>
          </div>

          <div style={cardStyle}>
            <h4>Upcoming Visits</h4>
            <p style={cardNumber}>0</p>
          </div>

          <div style={cardStyle}>
            <h4>Reports Uploaded</h4>
            <p style={cardNumber}>0</p>
          </div>

          <div style={cardStyle}>
            <h4>AI Suggestions</h4>
            <p style={cardNumber}>0</p>
          </div>
        </div>

        {/* Activity Section */}
        <div style={activityCard}>
          <h3>Recent Activity</h3>
          <p style={{ color: "#555" }}>
            No recent updates. Book appointments or upload reports to see activity here.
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
  background: "linear-gradient(180deg, #0d6efd, #003c8f)",
  color: "white",
  padding: "30px 20px"
};

const logoStyle = {
  textAlign: "center",
  marginBottom: "40px",
  letterSpacing: "1px"
};

const menuList = {
  listStyle: "none",
  padding: 0
};

const menuItem = {
  padding: "12px 15px",
  marginBottom: "10px",
  borderRadius: "8px",
  cursor: "pointer",
  transition: "0.3s"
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
  gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
  gap: "20px"
};

const cardStyle = {
  backgroundColor: "white",
  padding: "25px",
  borderRadius: "12px",
  boxShadow: "0 4px 15px rgba(0,0,0,0.05)",
  transition: "0.3s"
};

const cardNumber = {
  fontSize: "28px",
  fontWeight: "bold",
  marginTop: "10px",
  color: "#0d6efd"
};

const activityCard = {
  marginTop: "40px",
  backgroundColor: "white",
  padding: "25px",
  borderRadius: "12px",
  boxShadow: "0 4px 15px rgba(0,0,0,0.05)"
};

export default PatientDashboard;