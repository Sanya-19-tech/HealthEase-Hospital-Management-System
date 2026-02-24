import { useNavigate } from "react-router-dom";
import { useState, useEffect } from "react";

function UploadReport() {
  const navigate = useNavigate();
  const [selectedFile, setSelectedFile] = useState(null);
  const [error, setError] = useState("");
  const [uploaded, setUploaded] = useState(false);
  const [progress, setProgress] = useState(0);
  const [fadeIn, setFadeIn] = useState(false);

  useEffect(() => {
    setFadeIn(true);
  }, []);

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    setError("");
    setUploaded(false);
    setProgress(0);

    if (!file) return;

    // ✅ File type validation (PDF only)
    if (file.type !== "application/pdf") {
      setError("Only PDF files are allowed.");
      return;
    }

    // ✅ File size limit (5MB)
    const maxSize = 5 * 1024 * 1024;
    if (file.size > maxSize) {
      setError("File size must be less than 5MB.");
      return;
    }

    setSelectedFile(file);
  };

  const handleUpload = () => {
    if (!selectedFile) {
      setError("Please select a valid PDF file.");
      return;
    }

    setError("");
    setProgress(0);

    // Simulated upload progress
    const interval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          setUploaded(true);
          setTimeout(() => {
            setSelectedFile(null);
            setProgress(0);
          }, 2000);
          return 100;
        }
        return prev + 10;
      });
    }, 200);
  };

  return (
    <div style={backgroundWrapper}>
      <div style={overlay}></div>

      <div style={{ ...containerStyle, opacity: fadeIn ? 1 : 0 }}>

        {/* Header */}
        <div style={headerStyle}>
          <div>
            <h2 style={{ margin: 0 }}>Upload Medical Report</h2>
            <p style={{ margin: 0, color: "#666" }}>
              Upload PDF reports (Max 5MB)
            </p>
          </div>

          <button
            onClick={() => navigate("/patient-dashboard")}
            style={backButton}
          >
            ⬅ Back
          </button>
        </div>

        {/* Upload Card */}
        <div style={uploadCard}>

          <div style={uploadArea}>
            <p>Drag & Drop or Select PDF File</p>
            <input
              type="file"
              accept="application/pdf"
              onChange={handleFileChange}
              style={fileInput}
            />
          </div>

          {selectedFile && (
            <div style={filePreview}>
              📄 <strong>{selectedFile.name}</strong>
            </div>
          )}

          {error && (
            <div style={errorMessage}>
              ❌ {error}
            </div>
          )}

          {progress > 0 && (
            <div style={progressBarContainer}>
              <div
                style={{
                  ...progressBar,
                  width: `${progress}%`
                }}
              ></div>
            </div>
          )}

          <button style={uploadButton} onClick={handleUpload}>
            Upload Report
          </button>

          {uploaded && (
            <div style={successMessage}>
              ✅ Report uploaded successfully!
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
    "url('https://images.unsplash.com/photo-1586773860418-d37222d8fce3?auto=format&fit=crop&w=1600&q=80')",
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

const uploadCard = {
  backgroundColor: "white",
  padding: "40px",
  borderRadius: "12px",
  maxWidth: "500px",
  margin: "0 auto",
  textAlign: "center",
  boxShadow: "0 8px 20px rgba(0,0,0,0.1)"
};

const uploadArea = {
  border: "2px dashed #0d6efd",
  padding: "30px",
  borderRadius: "10px",
  marginBottom: "20px",
  backgroundColor: "#f8f9ff"
};

const fileInput = {
  marginTop: "10px"
};

const filePreview = {
  marginBottom: "15px",
  color: "#333"
};

const errorMessage = {
  color: "#dc3545",
  marginBottom: "10px",
  fontWeight: "500"
};

const uploadButton = {
  backgroundColor: "#0d6efd",
  color: "white",
  border: "none",
  padding: "10px 20px",
  borderRadius: "6px",
  cursor: "pointer",
  fontWeight: "500"
};

const successMessage = {
  marginTop: "15px",
  color: "#198754",
  fontWeight: "600"
};

const progressBarContainer = {
  width: "100%",
  height: "8px",
  backgroundColor: "#e9ecef",
  borderRadius: "10px",
  marginBottom: "15px",
  overflow: "hidden"
};

const progressBar = {
  height: "100%",
  backgroundColor: "#0d6efd",
  transition: "width 0.3s ease"
};

export default UploadReport;