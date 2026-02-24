import { useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";

function Hospitals() {
  const navigate = useNavigate();
  const [fadeIn, setFadeIn] = useState(false);

  useEffect(() => {
    setFadeIn(true);
  }, []);

  const hospitals = [
    {
      name: "City Care Hospital",
      address: "Civil Lines, Prayagraj",
      contact: "+91 9876543210",
      image: "https://images.unsplash.com/photo-1587351021759-3e566b6af7cc?auto=format&fit=crop&w=800&q=80"
    },
    {
      name: "Sunrise Medical Center",
      address: "Katra, Prayagraj",
      contact: "+91 9123456780",
      image: "https://images.unsplash.com/photo-1576091160550-2173dba999ef?auto=format&fit=crop&w=800&q=80"
    },
    {
      name: "Apollo Health Clinic",
      address: "Allahpur, Prayagraj",
      contact: "+91 9988776655",
      image: "https://images.unsplash.com/photo-1538108149393-fbbd81895907?auto=format&fit=crop&w=800&q=80"
    }
  ];

  return (
    <div style={backgroundWrapper}>
      <div style={overlay}></div>

      <div style={{ ...containerStyle, opacity: fadeIn ? 1 : 0 }}>

        {/* Header */}
        <div style={headerStyle}>
          <div>
            <h2 style={{ margin: 0 }}>Hospitals</h2>
            <p style={{ margin: 0, color: "#666" }}>
              Explore nearby healthcare centers
            </p>
          </div>

          <button
            onClick={() => navigate("/patient-dashboard")}
            style={backButton}
          >
            ⬅ Back
          </button>
        </div>

        {/* Hospital Cards */}
        <div style={cardGrid}>
          {hospitals.map((hospital, index) => (
            <div
              key={index}
              style={cardStyle}
              onMouseEnter={(e) =>
                (e.currentTarget.style.transform = "translateY(-5px)")
              }
              onMouseLeave={(e) =>
                (e.currentTarget.style.transform = "translateY(0)")
              }
            >
              <img
                src={hospital.image}
                alt={hospital.name}
                style={imageStyle}
              />

              <div style={{ padding: "15px" }}>
                <h3 style={{ margin: "0 0 10px 0" }}>{hospital.name}</h3>
                <p style={infoText}>📍 {hospital.address}</p>
                <p style={infoText}>📞 {hospital.contact}</p>

                <button style={viewButton}>
                  View Details
                </button>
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
  backgroundColor: "rgba(0, 0, 0, 0.45)"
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
  gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))",
  gap: "25px"
};

const cardStyle = {
  backgroundColor: "white",
  borderRadius: "12px",
  overflow: "hidden",
  boxShadow: "0 8px 20px rgba(0,0,0,0.1)",
  transition: "0.3s ease"
};

const imageStyle = {
  width: "100%",
  height: "180px",
  objectFit: "cover"
};

const infoText = {
  margin: "5px 0",
  color: "#555"
};

const viewButton = {
  marginTop: "10px",
  backgroundColor: "#0d6efd",
  color: "white",
  border: "none",
  padding: "8px 14px",
  borderRadius: "6px",
  cursor: "pointer"
};

export default Hospitals;