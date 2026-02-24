import { useState } from "react";
import { useNavigate } from "react-router-dom";

function Login() {
  const [role, setRole] = useState("");
  const navigate = useNavigate();

  const handleLogin = (e) => {
    e.preventDefault();

    if (role === "Patient") {
      navigate("/patient-dashboard");
    } else if (role === "Doctor") {
      navigate("/doctor-dashboard");
    } else if (role === "Hospital Admin") {
      navigate("/admin-dashboard");
    } else {
      alert("Please select a role");
    }
  };

  return (
    <div style={{ textAlign: "center", marginTop: "100px" }}>
      <h2>Login to HealthEase</h2>

      <form onSubmit={handleLogin} style={{ marginTop: "30px" }}>
        <div style={{ marginBottom: "15px" }}>
          <input
            type="email"
            placeholder="Enter Email"
            style={{ padding: "8px", width: "250px" }}
            required
          />
        </div>

        <div style={{ marginBottom: "15px" }}>
          <input
            type="password"
            placeholder="Enter Password"
            style={{ padding: "8px", width: "250px" }}
            required
          />
        </div>

        <div style={{ marginBottom: "15px" }}>
          <select
            value={role}
            onChange={(e) => setRole(e.target.value)}
            style={{ padding: "8px", width: "265px" }}
            required
          >
            <option value="">Select Role</option>
            <option value="Patient">Patient</option>
            <option value="Doctor">Doctor</option>
            <option value="Hospital Admin">Hospital Admin</option>
          </select>
        </div>

        <button style={{ padding: "8px 20px" }}>Login</button>
      </form>
    </div>
  );
}

export default Login;
