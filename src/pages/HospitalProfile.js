import { useState } from "react";
import { useNavigate } from "react-router-dom";

function HospitalProfile() {
  const navigate = useNavigate();

  const [hospitalName, setHospitalName] = useState("City Care Hospital");
  const [location, setLocation] = useState("Civil Lines, Prayagraj");
  const [contact, setContact] = useState("9876543210");
  const [email, setEmail] = useState("citycare@gmail.com");
  const [description, setDescription] = useState(
    "Leading multi-specialty hospital providing quality healthcare services."
  );
  const [logo, setLogo] = useState(null);
  const [saved, setSaved] = useState(false);

  const handleLogoUpload = (e) => {
    const file = e.target.files[0];
    if (file) {
      setLogo(URL.createObjectURL(file));
    }
  };

  const handleSave = () => {
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  };

  return (
    <div style={backgroundWrapper}>
      <div style={overlay}></div>

      <div style={containerStyle}>

        {/* Header */}
        <div style={headerStyle}>
          <div>
            <h2 style={{ margin: 0 }}>Hospital Profile</h2>
            <p style={{ margin: 0, color: "#666" }}>
              Manage hospital details and branding
            </p>
          </div>

          <button
            onClick={() => navigate("/admin-dashboard")}
            style={backButton}
          >
            ⬅ Back
          </button>
        </div>

        {/* Profile Card */}
        <div style={cardStyle}>

          {/* Logo Section */}
          <div style={{ textAlign: "center", marginBottom: "20px" }}>
            {logo ? (
              <img
                src={logo}
                alt="Hospital Logo"
                style={{ width: "120px", borderRadius: "10px" }}
              />
            ) : (
              <div style={logoPlaceholder}>No Logo</div>
            )}

            <input
              type="file"
              onChange={handleLogoUpload}
              style={{ marginTop: "10px" }}
            />
          </div>

          {/* Form Fields */}
          <label style={label}>Hospital Name</label>
          <input
            type="text"
            value={hospitalName}
            onChange={(e) => setHospitalName(e.target.value)}
            style={input}
          />

          <label style={label}>Location</label>
          <input
            type="text"
            value={location}
            onChange={(e) => setLocation(e.target.value)}
            style={input}
          />

          <label style={label}>Contact Number</label>
          <input
            type="text"
            value={contact}
            onChange={(e) => setContact(e.target.value)}
            style={input}
          />

          <label style={label}>Email</label>
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            style={input}
          />

          <label style={label}>Description</label>
          <textarea
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            style={textarea}
          />

          <button style={saveButton} onClick={handleSave}>
            Save Changes
          </button>

          {saved && (
            <div style={successMessage}>
              ✅ Hospital profile updated successfully!
            </div>
          )}

        </div>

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

const cardStyle = {
  backgroundColor: "white",
  padding: "30px",
  borderRadius: "12px",
  maxWidth: "600px",
  margin: "0 auto",
  boxShadow: "0 8px 20px rgba(0,0,0,0.1)"
};

const logoPlaceholder = {
  width: "120px",
  height: "120px",
  backgroundColor: "#e9ecef",
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  borderRadius: "10px",
  margin: "0 auto"
};

const label = {
  display: "block",
  marginTop: "15px",
  marginBottom: "5px",
  fontWeight: "600"
};

const input = {
  width: "100%",
  padding: "8px",
  borderRadius: "6px",
  border: "1px solid #ccc"
};

const textarea = {
  width: "100%",
  padding: "8px",
  borderRadius: "6px",
  border: "1px solid #ccc",
  height: "80px"
};

const saveButton = {
  marginTop: "20px",
  backgroundColor: "#2575fc",
  color: "white",
  border: "none",
  padding: "10px 16px",
  borderRadius: "6px",
  cursor: "pointer"
};

const successMessage = {
  marginTop: "15px",
  color: "#198754",
  fontWeight: "600"
};

export default HospitalProfile;