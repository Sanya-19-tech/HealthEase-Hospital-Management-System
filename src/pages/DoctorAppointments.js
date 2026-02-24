import { useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";

function DoctorAppointments() {
  const navigate = useNavigate();
  const [fadeIn, setFadeIn] = useState(false);
  const [selectedPatient, setSelectedPatient] = useState(null);

  const [appointments, setAppointments] = useState([
    {
      patient: "Rahul Verma",
      age: 32,
      problem: "Chest Pain",
      time: "10:00 AM",
      status: "Pending",
      avatar: "https://randomuser.me/api/portraits/men/11.jpg"
    },
    {
      patient: "Sneha Gupta",
      age: 27,
      problem: "Skin Allergy",
      time: "11:30 AM",
      status: "Completed",
      avatar: "https://randomuser.me/api/portraits/women/22.jpg"
    },
    {
      patient: "Aman Singh",
      age: 40,
      problem: "Knee Pain",
      time: "1:00 PM",
      status: "Pending",
      avatar: "https://randomuser.me/api/portraits/men/33.jpg"
    }
  ]);

  useEffect(() => {
    setFadeIn(true);
  }, []);

  const markAsCompleted = (index) => {
    const updated = [...appointments];
    updated[index].status = "Completed";
    setAppointments(updated);
  };

  return (
    <div style={backgroundWrapper}>
      <div style={overlay}></div>

      <div style={{ ...containerStyle, opacity: fadeIn ? 1 : 0 }}>

        {/* Header */}
        <div style={headerStyle}>
          <div>
            <h2 style={{ margin: 0 }}>Today's Appointments</h2>
            <p style={{ margin: 0, color: "#666" }}>
              Manage your scheduled patient visits
            </p>
          </div>

          <button
            onClick={() => navigate("/doctor-dashboard")}
            style={backButton}
          >
            ⬅ Back
          </button>
        </div>

        {/* Table */}
        <div style={tableCard}>
          <table style={tableStyle}>
            <thead>
              <tr style={theadRow}>
                <th style={thStyle}>Patient</th>
                <th style={thStyle}>Time</th>
                <th style={thStyle}>Status</th>
                <th style={thStyle}>Action</th>
              </tr>
            </thead>

            <tbody>
              {appointments.map((appt, index) => (
                <tr key={index} style={tbodyRow}>
                  <td>
                    <div style={patientCell}>
                      <img src={appt.avatar} alt="" style={avatarStyle} />
                      {appt.patient}
                    </div>
                  </td>

                  <td>{appt.time}</td>

                  <td>
                    <span
                      style={{
                        ...statusBadge,
                        backgroundColor:
                          appt.status === "Completed"
                            ? "#198754"
                            : "#ffc107"
                      }}
                    >
                      {appt.status}
                    </span>
                  </td>

                  <td style={{ display: "flex", gap: "8px" }}>
                    <button
                      style={viewButton}
                      onClick={() => setSelectedPatient(appt)}
                    >
                      View
                    </button>

                    {appt.status === "Pending" ? (
                      <button
                        style={completeButton}
                        onClick={() => markAsCompleted(index)}
                      >
                        Mark Completed
                      </button>
                    ) : (
                      <span style={completedText}>✔ Done</span>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Modal */}
        {selectedPatient && (
          <div style={modalOverlay}>
            <div style={modalStyle}>
              <h3>Patient Details</h3>

              <div style={{ display: "flex", alignItems: "center", gap: "15px" }}>
                <img
                  src={selectedPatient.avatar}
                  alt=""
                  style={{ width: "60px", borderRadius: "50%" }}
                />
                <div>
                  <p><strong>Name:</strong> {selectedPatient.patient}</p>
                  <p><strong>Age:</strong> {selectedPatient.age}</p>
                  <p><strong>Problem:</strong> {selectedPatient.problem}</p>
                  <p><strong>Time:</strong> {selectedPatient.time}</p>
                  <p><strong>Status:</strong> {selectedPatient.status}</p>
                </div>
              </div>

              <button
                style={{ ...viewButton, marginTop: "15px" }}
                onClick={() => setSelectedPatient(null)}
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
  transition: "opacity 0.5s ease",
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

const tableCard = {
  backgroundColor: "white",
  padding: "25px",
  borderRadius: "12px"
};

const tableStyle = { width: "100%", borderCollapse: "collapse" };
const theadRow = { backgroundColor: "#eef2ff" };
const thStyle = { padding: "12px", textAlign: "left" };
const tbodyRow = { borderBottom: "1px solid #eee" };

const patientCell = {
  display: "flex",
  alignItems: "center",
  gap: "10px"
};

const avatarStyle = {
  width: "40px",
  height: "40px",
  borderRadius: "50%"
};

const statusBadge = {
  padding: "5px 10px",
  borderRadius: "20px",
  fontSize: "12px",
  color: "black"
};

const viewButton = {
  backgroundColor: "#0d6efd",
  color: "white",
  border: "none",
  padding: "6px 12px",
  borderRadius: "6px",
  cursor: "pointer"
};

const completeButton = {
  backgroundColor: "#198754",
  color: "white",
  border: "none",
  padding: "6px 12px",
  borderRadius: "6px",
  cursor: "pointer"
};

const completedText = {
  color: "#198754",
  fontWeight: "600",
  alignSelf: "center"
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

export default DoctorAppointments;