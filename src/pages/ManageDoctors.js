import { useNavigate } from "react-router-dom";
import { useState } from "react";

function ManageDoctors() {
  const navigate = useNavigate();

  const [doctors, setDoctors] = useState([
    {
      name: "Dr. Anil Sharma",
      specialization: "Cardiologist",
      status: "Pending",
      email: "anil@gmail.com"
    },
    {
      name: "Dr. Riya Mehta",
      specialization: "Dermatologist",
      status: "Approved",
      email: "riya@gmail.com"
    },
    {
      name: "Dr. Imran Khan",
      specialization: "Orthopedic",
      status: "Pending",
      email: "imran@gmail.com"
    }
  ]);

  const approveDoctor = (index) => {
    const updated = [...doctors];
    updated[index].status = "Approved";
    setDoctors(updated);
  };

  const deleteDoctor = (index) => {
    const updated = [...doctors];
    updated.splice(index, 1);
    setDoctors(updated);
  };

  return (
    <div style={backgroundWrapper}>
      <div style={overlay}></div>

      <div style={containerStyle}>

        {/* Header */}
        <div style={headerStyle}>
          <div>
            <h2 style={{ margin: 0 }}>Manage Doctors</h2>
            <p style={{ margin: 0, color: "#666" }}>
              Approve or remove registered doctors
            </p>
          </div>

          <button
            onClick={() => navigate("/admin-dashboard")}
            style={backButton}
          >
            ⬅ Back
          </button>
        </div>

        {/* Table Card */}
        <div style={cardStyle}>
          <table style={tableStyle}>
            <thead>
              <tr style={theadRow}>
                <th style={thStyle}>Name</th>
                <th style={thStyle}>Specialization</th>
                <th style={thStyle}>Email</th>
                <th style={thStyle}>Status</th>
                <th style={thStyle}>Actions</th>
              </tr>
            </thead>

            <tbody>
              {doctors.map((doc, index) => (
                <tr key={index} style={tbodyRow}>
                  <td>{doc.name}</td>
                  <td>{doc.specialization}</td>
                  <td>{doc.email}</td>

                  <td>
                    <span
                      style={{
                        ...statusBadge,
                        backgroundColor:
                          doc.status === "Approved"
                            ? "#198754"
                            : "#ffc107"
                      }}
                    >
                      {doc.status}
                    </span>
                  </td>

                  <td style={{ display: "flex", gap: "8px" }}>
                    {doc.status === "Pending" && (
                      <button
                        style={approveButton}
                        onClick={() => approveDoctor(index)}
                      >
                        Approve
                      </button>
                    )}

                    <button
                      style={deleteButton}
                      onClick={() => deleteDoctor(index)}
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ))}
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
  backgroundColor: "#f1f3ff"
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

const approveButton = {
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

export default ManageDoctors;