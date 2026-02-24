import { useState } from "react";
import { useNavigate } from "react-router-dom";

function AdminMedicalCases() {
  const navigate = useNavigate();
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("All");
  const [selectedCase, setSelectedCase] = useState(null);

  const [cases, setCases] = useState([
    {
      patient: "Rahul Verma",
      doctor: "Dr. Sharma",
      diagnosis: "Hypertension",
      status: "Open",
      notes: "Blood pressure monitoring required."
    },
    {
      patient: "Sneha Gupta",
      doctor: "Dr. Mehta",
      diagnosis: "Skin Allergy",
      status: "Closed",
      notes: "Prescribed antihistamines."
    },
    {
      patient: "Aman Singh",
      doctor: "Dr. Khan",
      diagnosis: "Knee Injury",
      status: "Open",
      notes: "Physiotherapy recommended."
    }
  ]);

  const closeCase = (index) => {
    const updated = [...cases];
    updated[index].status = "Closed";
    setCases(updated);
  };

  const deleteCase = (index) => {
    const updated = [...cases];
    updated.splice(index, 1);
    setCases(updated);
  };

  const filteredCases = cases.filter((c) => {
    return (
      (filter === "All" || c.status === filter) &&
      c.patient.toLowerCase().includes(search.toLowerCase())
    );
  });

  const openCases = cases.filter(c => c.status === "Open").length;
  const closedCases = cases.filter(c => c.status === "Closed").length;

  return (
    <div style={backgroundWrapper}>
      <div style={overlay}></div>

      <div style={containerStyle}>

        {/* Header */}
        <div style={headerStyle}>
          <div>
            <h2 style={{ margin: 0 }}>Medical Cases</h2>
            <p style={{ margin: 0, color: "#666" }}>
              Monitor and manage patient medical cases
            </p>
          </div>

          <button
            onClick={() => navigate("/admin-dashboard")}
            style={backButton}
          >
            ⬅ Back
          </button>
        </div>

        {/* Statistics Cards */}
        <div style={statsContainer}>
          <div style={statCard}>
            <h3>Open Cases</h3>
            <p style={{ fontSize: "24px" }}>{openCases}</p>
          </div>
          <div style={statCard}>
            <h3>Closed Cases</h3>
            <p style={{ fontSize: "24px" }}>{closedCases}</p>
          </div>
          <div style={statCard}>
            <h3>Total Cases</h3>
            <p style={{ fontSize: "24px" }}>{cases.length}</p>
          </div>
        </div>

        {/* Filters */}
        <div style={filterContainer}>
          <input
            type="text"
            placeholder="Search by patient..."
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
            <option value="Open">Open</option>
            <option value="Closed">Closed</option>
          </select>
        </div>

        {/* Table */}
        <div style={cardStyle}>
          <table style={tableStyle}>
            <thead>
              <tr style={theadRow}>
                <th style={thStyle}>Patient</th>
                <th style={thStyle}>Doctor</th>
                <th style={thStyle}>Diagnosis</th>
                <th style={thStyle}>Status</th>
                <th style={thStyle}>Actions</th>
              </tr>
            </thead>

            <tbody>
              {filteredCases.map((c, index) => (
                <tr key={index} style={tbodyRow}>
                  <td>{c.patient}</td>
                  <td>{c.doctor}</td>
                  <td>{c.diagnosis}</td>

                  <td>
                    <span
                      style={{
                        ...statusBadge,
                        backgroundColor:
                          c.status === "Closed"
                            ? "#198754"
                            : "#ffc107"
                      }}
                    >
                      {c.status}
                    </span>
                  </td>

                  <td style={{ display: "flex", gap: "8px" }}>
                    <button
                      style={viewButton}
                      onClick={() => setSelectedCase(c)}
                    >
                      View
                    </button>

                    {c.status === "Open" && (
                      <button
                        style={closeButton}
                        onClick={() => closeCase(index)}
                      >
                        Close
                      </button>
                    )}

                    <button
                      style={deleteButton}
                      onClick={() => deleteCase(index)}
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ))}

              {filteredCases.length === 0 && (
                <tr>
                  <td colSpan="5" style={{ textAlign: "center", padding: "20px" }}>
                    No cases found.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        {/* Modal */}
        {selectedCase && (
          <div style={modalOverlay}>
            <div style={modalStyle}>
              <h3>Case Details</h3>
              <p><strong>Patient:</strong> {selectedCase.patient}</p>
              <p><strong>Doctor:</strong> {selectedCase.doctor}</p>
              <p><strong>Diagnosis:</strong> {selectedCase.diagnosis}</p>
              <p><strong>Status:</strong> {selectedCase.status}</p>
              <p><strong>Notes:</strong> {selectedCase.notes}</p>

              <button
                style={{ ...viewButton, marginTop: "15px" }}
                onClick={() => setSelectedCase(null)}
              >
                Close
              </button>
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

const statsContainer = {
  display: "flex",
  gap: "20px",
  marginBottom: "20px"
};

const statCard = {
  flex: 1,
  backgroundColor: "white",
  padding: "20px",
  borderRadius: "12px",
  textAlign: "center"
};

const filterContainer = {
  display: "flex",
  gap: "15px",
  marginBottom: "20px"
};

const searchInput = {
  flex: 1,
  padding: "8px",
  borderRadius: "6px",
  border: "1px solid #ccc"
};

const selectInput = {
  padding: "8px",
  borderRadius: "6px",
  border: "1px solid #ccc"
};

const cardStyle = {
  backgroundColor: "white",
  padding: "25px",
  borderRadius: "12px"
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

const viewButton = {
  backgroundColor: "#0d6efd",
  color: "white",
  border: "none",
  padding: "6px 12px",
  borderRadius: "6px",
  cursor: "pointer"
};

const closeButton = {
  backgroundColor: "#198754",
  color: "white",
  border: "none",
  padding: "6px 12px",
  borderRadius: "6px",
  cursor: "pointer"
};

const deleteButton = {
  backgroundColor: "#dc3545",
  color: "white",
  border: "none",
  padding: "6px 12px",
  borderRadius: "6px",
  cursor: "pointer"
};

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

export default AdminMedicalCases;