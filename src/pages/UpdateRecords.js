import { useNavigate } from "react-router-dom";
import { useState } from "react";

function UpdateRecords() {
  const navigate = useNavigate();

  const [selectedPatient, setSelectedPatient] = useState("");
  const [notes, setNotes] = useState("");
  const [prescription, setPrescription] = useState("");
  const [saved, setSaved] = useState(false);

  const patients = [
    "Rahul Verma",
    "Sneha Gupta",
    "Aman Singh"
  ];

  const handleSave = () => {
    if (!selectedPatient || !notes || !prescription) {
      alert("Please fill all fields.");
      return;
    }

    setSaved(true);

    setTimeout(() => {
      setSaved(false);
      setSelectedPatient("");
      setNotes("");
      setPrescription("");
    }, 2000);
  };

  return (
    <div style={backgroundWrapper}>
      <div style={overlay}></div>

      <div style={containerStyle}>

        {/* Header */}
        <div style={headerStyle}>
          <div>
            <h2 style={{ margin: 0 }}>Update Medical Records</h2>
            <p style={{ margin: 0, color: "#666" }}>
              Add notes and prescription for patients
            </p>
          </div>

          <button
            onClick={() => navigate("/doctor-dashboard")}
            style={backButton}
          >
            ⬅ Back
          </button>
        </div>

        {/* Form Card */}
        <div style={cardStyle}>

          {/* Patient Dropdown */}
          <label style={labelStyle}>Select Patient</label>
          <select
            value={selectedPatient}
            onChange={(e) => setSelectedPatient(e.target.value)}
            style={inputStyle}
          >
            <option value="">-- Choose Patient --</option>
            {patients.map((patient, index) => (
              <option key={index} value={patient}>
                {patient}
              </option>
            ))}
          </select>

          {/* Notes */}
          <label style={labelStyle}>Medical Notes</label>
          <textarea
            placeholder="Enter medical notes..."
            value={notes}
            onChange={(e) => setNotes(e.target.value)}
            style={textareaStyle}
          ></textarea>

          {/* Prescription */}
          <label style={labelStyle}>Prescription</label>
          <input
            type="text"
            placeholder="Enter prescription details..."
            value={prescription}
            onChange={(e) => setPrescription(e.target.value)}
            style={inputStyle}
          />

          {/* Save Button */}
          <button style={saveButton} onClick={handleSave}>
            Save Record
          </button>

          {saved && (
            <div style={successMessage}>
              ✅ Record updated successfully!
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

const labelStyle = {
  display: "block",
  marginTop: "15px",
  marginBottom: "5px",
  fontWeight: "600"
};

const inputStyle = {
  width: "100%",
  padding: "8px",
  borderRadius: "6px",
  border: "1px solid #ccc"
};

const textareaStyle = {
  width: "100%",
  padding: "8px",
  borderRadius: "6px",
  border: "1px solid #ccc",
  height: "80px"
};

const saveButton = {
  marginTop: "20px",
  backgroundColor: "#0d6efd",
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

export default UpdateRecords;