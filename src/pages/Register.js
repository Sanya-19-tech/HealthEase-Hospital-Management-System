import { useState } from "react";
import { useNavigate } from "react-router-dom";

function Register() {
  const navigate = useNavigate();
  const [role, setRole] = useState("");

  const handleRegister = (e) => {
    e.preventDefault();
    alert("Registration Successful (Frontend Only)");
    navigate("/");
  };

  return (
    <div
      style={{
        height: "100vh",
        backgroundImage:
          "url('https://images.unsplash.com/photo-1584438784894-089d6a62b8fa?auto=format&fit=crop&w=1600&q=80')",
        backgroundSize: "cover",
        backgroundPosition: "center",
        position: "relative",
        display: "flex",
        justifyContent: "center",
        alignItems: "center"
      }}
    >
      {/* Gradient Dark Overlay */}
      <div
        style={{
          position: "absolute",
          width: "100%",
          height: "100%",
          background:
            "linear-gradient(rgba(0,0,0,0.7), rgba(0,0,0,0.6))"
        }}
      ></div>

      {/* Glass Card */}
      <div
        style={{
          position: "relative",
          zIndex: 2,
          background: "rgba(255, 255, 255, 0.15)",
          backdropFilter: "blur(20px)",
          WebkitBackdropFilter: "blur(20px)",
          border: "1px solid rgba(255,255,255,0.3)",
          padding: "50px 40px",
          borderRadius: "20px",
          width: "380px",
          color: "white",
          boxShadow: "0 10px 40px rgba(0,0,0,0.4)"
        }}
      >
        <h2 style={{ textAlign: "center", marginBottom: "10px" }}>
          Join HealthEase
        </h2>

        <p style={{ textAlign: "center", marginBottom: "30px", fontSize: "14px" }}>
          Create your account to access smart healthcare services
        </p>

        <form onSubmit={handleRegister}>
          <input
            type="text"
            placeholder="Full Name"
            required
            style={inputStyle}
          />

          <input
            type="email"
            placeholder="Email Address"
            required
            style={inputStyle}
          />

          <input
            type="password"
            placeholder="Create Password"
            required
            style={inputStyle}
          />

          <select
            value={role}
            onChange={(e) => setRole(e.target.value)}
            required
            style={inputStyle}
          >
            <option value="">Select Role</option>
            <option value="Patient">Patient</option>
            <option value="Doctor">Doctor</option>
            <option value="Admin">Hospital Admin</option>
          </select>

          <button style={primaryButton}>
            Create Account
          </button>
        </form>

        <p style={{ marginTop: "20px", textAlign: "center", fontSize: "14px" }}>
          Already registered?
        </p>

        <button
          type="button"
          onClick={() => navigate("/")}
          style={secondaryButton}
        >
          Back to Login
        </button>
      </div>
    </div>
  );
}

const inputStyle = {
  width: "100%",
  marginBottom: "18px",
  padding: "12px",
  borderRadius: "8px",
  border: "none",
  fontSize: "14px"
};

const primaryButton = {
  width: "100%",
  padding: "12px",
  borderRadius: "8px",
  border: "none",
  backgroundColor: "#20c997",
  color: "white",
  fontWeight: "bold",
  fontSize: "15px",
  cursor: "pointer",
  transition: "0.3s ease"
};

const secondaryButton = {
  width: "100%",
  padding: "12px",
  borderRadius: "8px",
  border: "none",
  backgroundColor: "#0d6efd",
  color: "white",
  fontWeight: "bold",
  fontSize: "15px",
  cursor: "pointer",
  marginTop: "10px"
};

export default Register;
