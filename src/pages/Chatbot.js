import { useNavigate } from "react-router-dom";
import { useState, useEffect, useRef } from "react";

function Chatbot() {
  const navigate = useNavigate();
  const [messages, setMessages] = useState([
    { sender: "bot", text: "Hello! I am your HealthEase Assistant. How can I help you today?" }
  ]);
  const [input, setInput] = useState("");
  const [typing, setTyping] = useState(false);
  const chatEndRef = useRef(null);

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, typing]);

  const sendMessage = () => {
    if (!input.trim()) return;

    const userMessage = { sender: "user", text: input };
    setMessages([...messages, userMessage]);
    setInput("");
    setTyping(true);

    // Simulated bot reply
    setTimeout(() => {
      const botReply = {
        sender: "bot",
        text: "Thank you for your query. Our doctors will assist you soon."
      };
      setMessages((prev) => [...prev, botReply]);
      setTyping(false);
    }, 1200);
  };

  const handleKeyPress = (e) => {
    if (e.key === "Enter") {
      sendMessage();
    }
  };

  return (
    <div style={backgroundWrapper}>
      <div style={overlay}></div>

      <div style={containerStyle}>

        {/* Header */}
        <div style={headerStyle}>
          <div>
            <h2 style={{ margin: 0 }}>AI Health Assistant</h2>
            <p style={{ margin: 0, color: "#666" }}>
              Ask health-related questions anytime
            </p>
          </div>

          <button
            onClick={() => navigate("/patient-dashboard")}
            style={backButton}
          >
            ⬅ Back
          </button>
        </div>

        {/* Chat Card */}
        <div style={chatCard}>

          <div style={chatBox}>
            {messages.map((msg, index) => (
              <div
                key={index}
                style={{
                  ...messageBubble,
                  alignSelf: msg.sender === "user" ? "flex-end" : "flex-start",
                  backgroundColor:
                    msg.sender === "user" ? "#0d6efd" : "#e9ecef",
                  color: msg.sender === "user" ? "white" : "black"
                }}
              >
                {msg.text}
              </div>
            ))}

            {typing && (
              <div style={{ ...messageBubble, backgroundColor: "#e9ecef" }}>
                Typing...
              </div>
            )}

            <div ref={chatEndRef}></div>
          </div>

          {/* Input Area */}
          <div style={inputArea}>
            <input
              type="text"
              placeholder="Type your message..."
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={handleKeyPress}
              style={inputStyle}
            />

            <button onClick={sendMessage} style={sendButton}>
              Send
            </button>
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

const chatCard = {
  backgroundColor: "white",
  borderRadius: "12px",
  height: "500px",
  display: "flex",
  flexDirection: "column",
  boxShadow: "0 8px 20px rgba(0,0,0,0.1)"
};

const chatBox = {
  flex: 1,
  padding: "20px",
  overflowY: "auto",
  display: "flex",
  flexDirection: "column",
  gap: "10px"
};

const messageBubble = {
  padding: "10px 14px",
  borderRadius: "16px",
  maxWidth: "70%"
};

const inputArea = {
  display: "flex",
  padding: "15px",
  borderTop: "1px solid #eee"
};

const inputStyle = {
  flex: 1,
  padding: "10px",
  borderRadius: "6px",
  border: "1px solid #ccc",
  marginRight: "10px"
};

const sendButton = {
  backgroundColor: "#0d6efd",
  color: "white",
  border: "none",
  padding: "10px 16px",
  borderRadius: "6px",
  cursor: "pointer"
};

export default Chatbot;