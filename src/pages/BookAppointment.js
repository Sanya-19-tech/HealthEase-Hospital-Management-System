import { useNavigate } from "react-router-dom";
import { useState, useEffect } from "react";

function BookAppointment() {
  const navigate = useNavigate();
  const [selectedDoctor, setSelectedDoctor] = useState(null);
  const [confirmed, setConfirmed] = useState(false);
  const [appointmentDate, setAppointmentDate] = useState("");
  const [fadeIn, setFadeIn] = useState(false);

  useEffect(() => {
    setFadeIn(true);
  }, []);

  const doctors = [
    {
      name: "Dr. Anil Sharma",
      specialization: "Cardiologist",
      time: "10:00 AM - 2:00 PM",
      avatar: "https://randomuser.me/api/portraits/men/32.jpg"
    },
    {
      name: "Dr. Riya Mehta",
      specialization: "Dermatologist",
      time: "3:00 PM - 6:00 PM",
      avatar: "https://randomuser.me/api/portraits/women/44.jpg"
    },
    {
      name: "Dr. Imran Khan",
      specialization: "Orthopedic",
      time: "11:00 AM - 4:00 PM",
      avatar: "https://randomuser.me/api/portraits/men/76.jpg"
    }
  ];

  const confirmBooking = () => {
    if (!appointmentDate) {
      alert("Please select appointment date");
      return;
    }
    setConfirmed(true);
    setTimeout(() => {
      setSelectedDoctor(null);
      setConfirmed(false);
      setAppointmentDate("");
    }, 2500);
  };

  return (
    <div style={backgroundWrapper}>
      <div style={overlay}></div>

      <div style={{ ...containerStyle, opacity: fadeIn ? 1 : 0 }}>

        {/* Header */}
        <div style={headerStyle}>
          <div>
            <h2 style={{ margin: 0 }}>Book Appointment</h2>
            <p style={{ margin: 0, color: "#666" }}>
              Choose your doctor and select appointment date
            </p>
          </div>

          <div>
            <button onClick={() => navigate("/patient-dashboard")} style={backButton}>
              ⬅ Back
            </button>
            <button onClick={() => navigate("/")} style={logoutButton}>
              Logout
            </button>
          </div>
        </div>

        {/* Doctor Table */}
        <div style={tableCard}>
          <h3 style={{ marginBottom: "20px" }}>Available Doctors</h3>

          <table style={tableStyle}>
            <thead>
              <tr style={tableHeaderRow}>
                <th style={thStyle}>Doctor</th>
                <th style={thStyle}>Specialization</th>
                <th style={thStyle}>Available Time</th>
                <th style={thStyle}>Action</th>
              </tr>
            </thead>

            <tbody>
              {doctors.map((doctor, index) => (
                <tr
                  key={index}
                  style={tableRow}
                  onMouseEnter={(e) => (e.currentTarget.style.background = "#f1f5ff")}
                  onMouseLeave={(e) => (e.currentTarget.style.background = "transparent")}
                >
                  <td>
                    <div style={doctorCell}>
                      <img
                        src={doctor.avatar}
                        alt={doctor.name}
                        style={avatarStyle}
                      />
                      <span>{doctor.name}</span>
                    </div>
                  </td>
                  <td>{doctor.specialization}</td>
                  <td>{doctor.time}</td>
                  <td>
                    <button
                      style={bookButton}
                      onClick={() => setSelectedDoctor(doctor)}
                    >
                      Book Now
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Modal */}
        {selectedDoctor && (
          <div style={modalOverlay}>
            <div style={modalStyle}>
              {!confirmed ? (
                <>
                  <h3>Confirm Appointment</h3>
                  <div style={{ display: "flex", alignItems: "center", marginTop: "10px" }}>
                    <img src={selectedDoctor.avatar} alt="" style={modalAvatar} />
                    <div>
                      <p style={{ margin: 0 }}><strong>{selectedDoctor.name}</strong></p>
                      <p style={{ margin: 0 }}>{selectedDoctor.specialization}</p>
                    </div>
                  </div>

                  <div style={{ marginTop: "15px" }}>
                    <label>Select Date:</label>
                    <input
                      type="date"
                      value={appointmentDate}
                      onChange={(e) => setAppointmentDate(e.target.value)}
                      style={dateInput}
                    />
                  </div>

                  <div style={{ marginTop: "20px" }}>
                    <button style={confirmButton} onClick={confirmBooking}>
                      Confirm
                    </button>
                    <button
                      style={cancelButton}
                      onClick={() => setSelectedDoctor(null)}
                    >
                      Cancel
                    </button>
                  </div>
                </>
              ) : (
                <div style={{ textAlign: "center" }}>
                  <h3 style={{ color: "#198754" }}>
                    ✅ Appointment Confirmed!
                  </h3>
                  <p>Your appointment on {appointmentDate} is booked.</p>
                </div>
              )}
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
    "url('https://images.unsplash.com/photo-1586773860418-d37222d8fce3?auto=format&fit=crop&w=1600&q=80')",
  backgroundSize: "cover",
  backgroundPosition: "center",
  position: "relative"
};

const overlay = {
  position: "absolute",
  width: "100%",
  height: "100%",
  backgroundColor: "rgba(0, 0, 0, 0.45)"
};

const containerStyle = {
  minHeight: "100vh",
  padding: "40px",
  position: "relative",
  zIndex: 2,
  transition: "opacity 0.6s ease",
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

const tableCard = {
  backgroundColor: "white",
  padding: "25px",
  borderRadius: "12px"
};

const tableStyle = { width: "100%", borderCollapse: "collapse" };
const tableHeaderRow = { backgroundColor: "#f1f3f6" };
const thStyle = { padding: "12px", textAlign: "left", fontWeight: "600" };
const tableRow = { borderBottom: "1px solid #eee", transition: "0.3s" };

const doctorCell = { display: "flex", alignItems: "center", gap: "12px" };
const avatarStyle = { width: "40px", height: "40px", borderRadius: "50%" };
const modalAvatar = { width: "50px", height: "50px", borderRadius: "50%", marginRight: "10px" };

const bookButton = {
  backgroundColor: "#0d6efd",
  color: "white",
  border: "none",
  padding: "8px 16px",
  borderRadius: "6px",
  cursor: "pointer"
};

const backButton = { backgroundColor: "#6c757d", color: "white", padding: "8px 14px", borderRadius: "6px", border: "none", marginRight: "10px", cursor: "pointer" };
const logoutButton = { backgroundColor: "#dc3545", color: "white", padding: "8px 14px", borderRadius: "6px", border: "none", cursor: "pointer" };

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

const confirmButton = { backgroundColor: "#198754", color: "white", padding: "8px 14px", borderRadius: "6px", border: "none", marginRight: "10px", cursor: "pointer" };
const cancelButton = { backgroundColor: "#dc3545", color: "white", padding: "8px 14px", borderRadius: "6px", border: "none", cursor: "pointer" };
const dateInput = { width: "100%", padding: "8px", marginTop: "5px", borderRadius: "6px", border: "1px solid #ccc" };

export default BookAppointment;