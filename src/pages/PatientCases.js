import { useNavigate } from "react-router-dom";
import { useState } from "react";

function PatientCases() {
  const navigate = useNavigate();
  const [selectedCase, setSelectedCase] = useState(null);

  const cases = [
    {
      patient: "Rahul Verma",
      age: 32,
      diagnosis: "Hypertension",
      status: "Open",
      notes: "Patient experiencing high blood pressure for 2 weeks.",
      avatar: "https://randomuser.me/api/portraits/men/21.jpg"
    },
    {
      patient: "Sneha Gupta",
      age: 27,
      diagnosis: "Skin Allergy",
      status: "Closed",
      notes: "Allergy treated with antihistamines.",
      avatar: "https://randomuser.me/api/portraits/women/45.jpg"
    },
    {
      patient: "Aman Singh",
      age: 40,
      diagnosis: "Knee Pain",
      status: "Open",
      notes: "Requires physiotherapy sessions.",
      avatar: "https://randomuser.me/api/portraits/men/50.jpg"
    }
  ];

  return (
    <div style={backgroundWrapper}>
      <div style={overlay}></div>

      <div style={containerStyle}>

        {/* Header */}
        <div style={headerStyle}>
          <div>
            <h2 style={{ margin: 0 }}>Patient Cases</h2>
            <p style={{ margin: 0, color: "#666" }}>
              View and manage patient medical cases
            </p>
          </div>

          <button
            onClick={() => navigate("/doctor-dashboard")}
            style={backButton}
          >
            ⬅ Back
          </button>
        </div>

        {/* Case Cards */}
        <div style={cardGrid}>
          {cases.map((item, index) => (
            <div key={index} style={cardStyle}>

              <div style={cardHeader}>
                <img src={item.avatar} alt="" style={avatarStyle} />

                <div>
                  <h3 style={{ margin: 0 }}>{item.patient}</h3>
                  <p style={{ margin: 0, color: "#555" }}>
                    Diagnosis: {item.diagnosis}
                  </p>
                </div>

                <span
                  style={{
                    ...statusBadge,
                    backgroundColor:
                      item.status === "Open"
                        ? "#ffc107"
                        : "#198754"
                  }}
                >
                  {item.status}
                </span>
              </div>

              <button
                style={viewButton}
                onClick={() => setSelectedCase(item)}
              >
                View Case
              </button>

            </div>
          ))}
        </div>

        {/* Modal */}
        {selectedCase && (
          <div style={modalOverlay}>
            <div style={modalStyle}>
              <h3>Case Details</h3>

              <div style={{ marginTop: "15px" }}>
                <p><strong>Name:</strong> {selectedCase.patient}</p>
                <p><strong>Age:</strong> {selectedCase.age}</p>
                <p><strong>Diagnosis:</strong> {selectedCase.diagnosis}</p>
                <p><strong>Status:</strong> {selectedCase.status}</p>
                <p><strong>Notes:</strong> {selectedCase.notes}</p>
              </div>

              <button
                style={{ ...viewButton, marginTop: "15px" }}
                onClick={() => setSelectedCase(null)}
              >
                Close
              </button>
            </div>
          </div>
        )}

      </div>
    </div>
  );
}

/* ================= STYLES ================= */

const backgroundWrapper = {
  minHeight: "100vh",
  backgroundImage:
    "url('https://images.unsplash.com/photo-1587351021759-3e566b6af7cc?auto=format&fit=crop&w=1600&q=80')",
  backgroundSize: "cover",
  backgroundPosition: "center",
  position: "relative"
};

const overlay = {
  position: "absolute",
  width: "100%",
  height: "100%",
  backgroundColor: "rgba(0,0,0,0.45)"
};

const containerStyle = {
  padding: "40px",
  position: "relative",
  zIndex: 2,
  fontFamily: "Segoe UI, sans-serif"
};

const headerStyle = {
  backgroundColor: "white",
  padding: "20px 30px",
  borderRadius: "12px",
  display: "flex",
  justifyContent: "space-between",
  alignItems: "center",
  marginBottom: "25px"
};

const backButton = {
  backgroundColor: "#6c757d",
  color: "white",
  border: "none",
  padding: "8px 14px",
  borderRadius: "6px",
  cursor: "pointer"
};

const cardGrid = {
  display: "grid",
  gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))",
  gap: "25px"
};

const cardStyle = {
  backgroundColor: "white",
  padding: "20px",
  borderRadius: "12px",
  boxShadow: "0 8px 20px rgba(0,0,0,0.1)"
};

const cardHeader = {
  display: "flex",
  alignItems: "center",
  justifyContent: "space-between",
  gap: "10px"
};

const avatarStyle = {
  width: "50px",
  height: "50px",
  borderRadius: "50%"
};

const statusBadge = {
  padding: "5px 10px",
  borderRadius: "20px",
  fontSize: "12px",
  color: "black"
};

const viewButton = {
  marginTop: "15px",
  backgroundColor: "#0d6efd",
  color: "white",
  border: "none",
  padding: "8px 14px",
  borderRadius: "6px",
  cursor: "pointer"
};

const modalOverlay = {
  position: "fixed",
  top: 0,
  left: 0,
  width: "100%",
  height: "100%",
  backgroundColor: "rgba(0,0,0,0.5)",
  display: "flex",
  justifyContent: "center",
  alignItems: "center"
};

const modalStyle = {
  backgroundColor: "white",
  padding: "30px",
  borderRadius: "12px",
  width: "350px"
};

export default PatientCases;