import { useState } from "react";
import { useNavigate } from "react-router-dom";

function Home() {
  const navigate = useNavigate();
  const [role, setRole] = useState("");

  const handleLogin = (e) => {
    e.preventDefault();

    if (role === "Patient") navigate("/patient-dashboard");
    else if (role === "Doctor") navigate("/doctor-dashboard");
    else if (role === "Admin") navigate("/admin-dashboard");
    else alert("Please select role");
  };

  return (
    <div
      style={{
        height: "100vh",
        backgroundImage:
          "url('https://images.unsplash.com/photo-1576091160550-2173dba999ef?auto=format&fit=crop&w=1600&q=80')",
        backgroundSize: "cover",
        backgroundPosition: "center",
        position: "relative"
      }}
    >
      {/* Dark Overlay */}
      <div
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          width: "100%",
          height: "100%",
          backgroundColor: "rgba(0, 0, 0, 0.65)"
        }}
      ></div>

      {/* Center Content */}
      <div
        style={{
          position: "relative",
          zIndex: 2,
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          alignItems: "center",
          color: "white",
          textAlign: "center"
        }}
      >
        <h1 style={{ fontSize: "48px", marginBottom: "10px" }}>
          HealthEase
        </h1>

        <p style={{ marginBottom: "40px", fontSize: "18px" }}>
          Your Gateway to Efficient Healthcare Management
        </p>

        {/* Glass Login Card */}
        <div
          style={{
            background: "rgba(255, 255, 255, 0.15)",
            backdropFilter: "blur(15px)",
            WebkitBackdropFilter: "blur(15px)",
            border: "1px solid rgba(255,255,255,0.3)",
            padding: "40px",
            borderRadius: "15px",
            width: "320px",
            color: "white",
            boxShadow: "0 8px 32px rgba(0,0,0,0.3)"
          }}
        >
          <h3 style={{ marginBottom: "20px" }}>User Login</h3>

          <form onSubmit={handleLogin}>
            <input
              type="email"
              placeholder="Email"
              required
              style={{
                width: "100%",
                marginBottom: "15px",
                padding: "10px",
                borderRadius: "6px",
                border: "none"
              }}
            />

            <input
              type="password"
              placeholder="Password"
              required
              style={{
                width: "100%",
                marginBottom: "15px",
                padding: "10px",
                borderRadius: "6px",
                border: "none"
              }}
            />

            <select
              value={role}
              onChange={(e) => setRole(e.target.value)}
              required
              style={{
                width: "100%",
                marginBottom: "20px",
                padding: "10px",
                borderRadius: "6px",
                border: "none"
              }}
            >
              <option value="">Select Role</option>
              <option value="Patient">Patient</option>
              <option value="Doctor">Doctor</option>
              <option value="Admin">Admin</option>
            </select>

            <button
              style={{
                width: "100%",
                padding: "10px",
                borderRadius: "6px",
                border: "none",
                backgroundColor: "#0d6efd",
                color: "white",
                fontWeight: "bold",
                cursor: "pointer"
              }}
            >
              Login
            </button>
          </form>

          <p style={{ marginTop: "15px", fontSize: "14px" }}>
            Don’t have an account?
          </p>

          <button
            type="button"
            onClick={() => navigate("/register")}
            style={{
              width: "100%",
              padding: "10px",
              borderRadius: "6px",
              border: "none",
              backgroundColor: "#198754",
              color: "white",
              fontWeight: "bold",
              cursor: "pointer",
              marginTop: "8px"
            }}
          >
            Register
          </button>
        </div>
      </div>
    </div>
  );
}

export default Home;
