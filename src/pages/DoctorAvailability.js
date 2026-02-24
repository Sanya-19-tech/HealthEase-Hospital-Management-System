import { useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";

function DoctorAvailability() {
  const navigate = useNavigate();
  const [fadeIn, setFadeIn] = useState(false);

  useEffect(() => {
    setFadeIn(true);
  }, []);

  const doctors = [
    {
      name: "Dr. Anil Sharma",
      specialization: "Cardiologist",
      status: "Available",
      slots: ["10:00 AM", "11:00 AM", "1:00 PM"],
      avatar: "https://randomuser.me/api/portraits/men/32.jpg"
    },
    {
      name: "Dr. Riya Mehta",
      specialization: "Dermatologist",
      status: "Busy",
      slots: ["3:00 PM", "4:00 PM"],
      avatar: "https://randomuser.me/api/portraits/women/44.jpg"
    },
    {
      name: "Dr. Imran Khan",
      specialization: "Orthopedic",
      status: "Available",
      slots: ["11:00 AM", "2:00 PM", "4:00 PM"],
      avatar: "https://randomuser.me/api/portraits/men/76.jpg"
    }
  ];

  return (
    <div style={backgroundWrapper}>
      <div style={overlay}></div>

      <div style={{ ...containerStyle, opacity: fadeIn ? 1 : 0 }}>

        {/* Header */}
        <div style={headerStyle}>
          <div>
            <h2 style={{ margin: 0 }}>Doctor Availability</h2>
            <p style={{ margin: 0, color: "#666" }}>
              Check available time slots before booking
            </p>
          </div>

          <button
            onClick={() => navigate("/patient-dashboard")}
            style={backButton}
          >
            ⬅ Back
          </button>
        </div>

        {/* Doctor Cards */}
        <div style={cardGrid}>
          {doctors.map((doctor, index) => (
            <div key={index} style={cardStyle}>

              <div style={doctorHeader}>
                <img src={doctor.avatar} alt="" style={avatarStyle} />
                <div>
                  <h3 style={{ margin: 0 }}>{doctor.name}</h3>
                  <p style={{ margin: 0, color: "#555" }}>
                    {doctor.specialization}
                  </p>
                </div>

                <span
                  style={{
                    ...statusBadge,
                    backgroundColor:
                      doctor.status === "Available"
                        ? "#198754"
                        : "#dc3545"
                  }}
                >
                  {doctor.status}
                </span>
              </div>

              <div style={{ marginTop: "15px" }}>
                <strong>Available Slots:</strong>
                <div style={slotContainer}>
                  {doctor.slots.map((slot, i) => (
                    <span key={i} style={slotStyle}>
                      {slot}
                    </span>
                  ))}
                </div>
              </div>

            </div>
          ))}
        </div>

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
  backgroundColor: "rgba(0,0,0,0.45)"
};

const containerStyle = {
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
  marginBottom: "30px"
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
  gridTemplateColumns: "repeat(auto-fit, minmax(320px, 1fr))",
  gap: "25px"
};

const cardStyle = {
  backgroundColor: "white",
  padding: "20px",
  borderRadius: "12px",
  boxShadow: "0 8px 20px rgba(0,0,0,0.1)"
};

const doctorHeader = {
  display: "flex",
  alignItems: "center",
  justifyContent: "space-between"
};

const avatarStyle = {
  width: "50px",
  height: "50px",
  borderRadius: "50%",
  marginRight: "15px"
};

const statusBadge = {
  color: "white",
  padding: "5px 10px",
  borderRadius: "20px",
  fontSize: "12px"
};

const slotContainer = {
  marginTop: "10px",
  display: "flex",
  flexWrap: "wrap",
  gap: "10px"
};

const slotStyle = {
  backgroundColor: "#e9f0ff",
  padding: "6px 10px",
  borderRadius: "6px",
  fontSize: "13px"
};

export default DoctorAvailability;