import { useNavigate } from "react-router-dom";
import { useState } from "react";

function ManageAvailability() {
  const navigate = useNavigate();

  const [isAvailable, setIsAvailable] = useState(true);
  const [newSlot, setNewSlot] = useState("");
  const [slots, setSlots] = useState([
    "10:00 AM",
    "11:00 AM",
    "2:00 PM"
  ]);

  const addSlot = () => {
    if (!newSlot.trim()) return;
    setSlots([...slots, newSlot]);
    setNewSlot("");
  };

  const removeSlot = (index) => {
    const updated = [...slots];
    updated.splice(index, 1);
    setSlots(updated);
  };

  return (
    <div style={backgroundWrapper}>
      <div style={overlay}></div>

      <div style={containerStyle}>

        {/* Header */}
        <div style={headerStyle}>
          <div>
            <h2 style={{ margin: 0 }}>Manage Availability</h2>
            <p style={{ margin: 0, color: "#666" }}>
              Update your schedule and time slots
            </p>
          </div>

          <button
            onClick={() => navigate("/doctor-dashboard")}
            style={backButton}
          >
            ⬅ Back
          </button>
        </div>

        {/* Availability Card */}
        <div style={cardStyle}>

          {/* Toggle Availability */}
          <div style={toggleContainer}>
            <span style={{ fontWeight: "600" }}>Status:</span>

            <button
              onClick={() => setIsAvailable(!isAvailable)}
              style={{
                ...toggleButton,
                backgroundColor: isAvailable ? "#198754" : "#dc3545"
              }}
            >
              {isAvailable ? "Available" : "Not Available"}
            </button>
          </div>

          <hr style={{ margin: "25px 0" }} />

          {/* Add Time Slot */}
          <div style={slotInputContainer}>
            <input
              type="text"
              placeholder="Enter new time slot (e.g., 4:00 PM)"
              value={newSlot}
              onChange={(e) => setNewSlot(e.target.value)}
              style={inputStyle}
            />
            <button onClick={addSlot} style={addButton}>
              Add Slot
            </button>
          </div>

          {/* Slot List */}
          <div style={slotList}>
            {slots.map((slot, index) => (
              <div key={index} style={slotItem}>
                <span>{slot}</span>
                <button
                  onClick={() => removeSlot(index)}
                  style={removeButton}
                >
                  Remove
                </button>
              </div>
            ))}
          </div>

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

const toggleContainer = {
  display: "flex",
  justifyContent: "space-between",
  alignItems: "center"
};

const toggleButton = {
  color: "white",
  border: "none",
  padding: "8px 16px",
  borderRadius: "20px",
  cursor: "pointer",
  fontWeight: "600"
};

const slotInputContainer = {
  display: "flex",
  gap: "10px",
  marginBottom: "20px"
};

const inputStyle = {
  flex: 1,
  padding: "8px",
  borderRadius: "6px",
  border: "1px solid #ccc"
};

const addButton = {
  backgroundColor: "#0d6efd",
  color: "white",
  border: "none",
  padding: "8px 14px",
  borderRadius: "6px",
  cursor: "pointer"
};

const slotList = {
  display: "flex",
  flexDirection: "column",
  gap: "10px"
};

const slotItem = {
  display: "flex",
  justifyContent: "space-between",
  alignItems: "center",
  padding: "10px",
  backgroundColor: "#f8f9fa",
  borderRadius: "6px"
};

const removeButton = {
  backgroundColor: "#dc3545",
  color: "white",
  border: "none",
  padding: "6px 10px",
  borderRadius: "6px",
  cursor: "pointer"
};

export default ManageAvailability;