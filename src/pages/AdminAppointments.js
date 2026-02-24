import { useState } from "react";
import { useNavigate } from "react-router-dom";

function AdminAppointments() {
  const navigate = useNavigate();

  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("All");

  const [appointments, setAppointments] = useState([
    {
      patient: "Rahul Verma",
      doctor: "Dr. Sharma",
      date: "24 Feb 2026",
      status: "Pending"
    },
    {
      patient: "Sneha Gupta",
      doctor: "Dr. Mehta",
      date: "25 Feb 2026",
      status: "Approved"
    },
    {
      patient: "Aman Singh",
      doctor: "Dr. Khan",
      date: "26 Feb 2026",
      status: "Completed"
    }
  ]);

  const deleteAppointment = (index) => {
    const updated = [...appointments];
    updated.splice(index, 1);
    setAppointments(updated);
  };

  const filteredAppointments = appointments.filter((appt) => {
    return (
      (filter === "All" || appt.status === filter) &&
      appt.patient.toLowerCase().includes(search.toLowerCase())
    );
  });

  return (
    <div style={backgroundWrapper}>
      <div style={overlay}></div>

      <div style={containerStyle}>

        {/* Header */}
        <div style={headerStyle}>
          <div>
            <h2 style={{ margin: 0 }}>All Appointments</h2>
            <p style={{ margin: 0, color: "#666" }}>
              Monitor and manage all hospital appointments
            </p>
          </div>

          <button
            onClick={() => navigate("/admin-dashboard")}
            style={backButton}
          >
            ⬅ Back
          </button>
        </div>

        {/* Filters */}
        <div style={filterContainer}>
          <input
            type="text"
            placeholder="Search by patient name..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            style={searchInput}
          />

          <select
            value={filter}
            onChange={(e) => setFilter(e.target.value)}
            style={selectInput}
          >
            <option value="All">All</option>
            <option value="Pending">Pending</option>
            <option value="Approved">Approved</option>
            <option value="Completed">Completed</option>
          </select>
        </div>

        {/* Table */}
        <div style={cardStyle}>
          <table style={tableStyle}>
            <thead>
              <tr style={theadRow}>
                <th style={thStyle}>Patient</th>
                <th style={thStyle}>Doctor</th>
                <th style={thStyle}>Date</th>
                <th style={thStyle}>Status</th>
                <th style={thStyle}>Action</th>
              </tr>
            </thead>

            <tbody>
              {filteredAppointments.map((appt, index) => (
                <tr key={index} style={tbodyRow}>
                  <td>{appt.patient}</td>
                  <td>{appt.doctor}</td>
                  <td>{appt.date}</td>

                  <td>
                    <span
                      style={{
                        ...statusBadge,
                        backgroundColor:
                          appt.status === "Completed"
                            ? "#198754"
                            : appt.status === "Approved"
                            ? "#0d6efd"
                            : "#ffc107"
                      }}
                    >
                      {appt.status}
                    </span>
                  </td>

                  <td>
                    <button
                      style={deleteButton}
                      onClick={() => deleteAppointment(index)}
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ))}

              {filteredAppointments.length === 0 && (
                <tr>
                  <td colSpan="5" style={{ textAlign: "center", padding: "20px" }}>
                    No appointments found.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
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

const filterContainer = {
  display: "flex",
  gap: "15px",
  marginBottom: "20px"
};

const searchInput = {
  padding: "8px",
  borderRadius: "6px",
  border: "1px solid #ccc",
  flex: 1
};

const selectInput = {
  padding: "8px",
  borderRadius: "6px",
  border: "1px solid #ccc"
};

const cardStyle = {
  backgroundColor: "white",
  padding: "25px",
  borderRadius: "12px",
  boxShadow: "0 8px 20px rgba(0,0,0,0.1)"
};

const tableStyle = {
  width: "100%",
  borderCollapse: "collapse"
};

const theadRow = {
  backgroundColor: "#eef2ff"
};

const thStyle = {
  padding: "12px",
  textAlign: "left"
};

const tbodyRow = {
  borderBottom: "1px solid #eee"
};

const statusBadge = {
  padding: "5px 10px",
  borderRadius: "20px",
  fontSize: "12px",
  color: "black"
};

const deleteButton = {
  backgroundColor: "#dc3545",
  color: "white",
  border: "none",
  padding: "6px 12px",
  borderRadius: "6px",
  cursor: "pointer"
};

export default AdminAppointments;