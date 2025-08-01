import React, { useState } from "react";

const messages = [
  "Your love is like a fairytale. Keep writing your story 💖",
  "A bond this strong is written in the stars ✨",
  "Your hearts beat as one 💓",
  "You complete each other perfectly 💑",
  "You are made for each other — pure magic 🔮",
  "Even Cupid would be jealous of your connection 💘"
];

export default function LoveCalculator() {
  const [name1, setName1] = useState("");
  const [name2, setName2] = useState("");
  const [result, setResult] = useState(null);

  const calculateLove = () => {
    if (!name1.trim() || !name2.trim()) {
      alert("Please enter both names 💌");
      return;
    }
    const percent = Math.floor(Math.random() * 51) + 50;
    const message = messages[Math.floor(Math.random() * messages.length)];
    setResult({ percent, message });
  };

  const copyToClipboard = () => {
    if (!result) return;
    const text = `${name1} ❤️ ${name2}: ${result.percent}% Compatibility. "${result.message}"`;
    navigator.clipboard.writeText(text);
    alert("Copied to clipboard! 📋");
  };

  const shareOnWhatsApp = () => {
    if (!result) return;
    const text = `${name1} ❤️ ${name2} have ${result.percent}% compatibility!\n"${result.message}"`;
    const url = `https://wa.me/?text=${encodeURIComponent(text)}`;
    window.open(url, "_blank");
  };

  return (
    <div
      style={{
        position: "relative",
        width: "100vw",
        height: "100vh",
        overflow: "hidden",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        fontFamily: "'Segoe UI', sans-serif"
      }}
    >
      {/* Background Video */}
      <video
        autoPlay
        loop
        muted
        playsInline
        style={{
          position: "fixed",
          top: 0,
          left: 0,
          width: "100vw",
          height: "100vh",
          objectFit: "cover",
          zIndex: -10
        }}
      >
        <source
          src="https://cdn.pixabay.com/video/2019/01/31/21067-315136950_large.mp4"
          type="video/mp4"
        />
        Your browser does not support the video tag.
      </video>

      {/* Love Calculator Container */}
      <div
        style={{
          maxWidth: "400px",
          width: "90%",
          padding: "2rem",
          background: "linear-gradient(135deg, rgba(255,154,162,0.85), rgba(255,182,185,0.85))",
          color: "#fff",
          borderRadius: "20px",
          textAlign: "center",
          boxShadow: "0 0 20px rgba(0, 0, 0, 0.3)",
          zIndex: 1
        }}
      >
        <h1 style={{ fontSize: "1.8rem", marginBottom: "1rem" }}>
          💘 Love Message Generator 💘
        </h1>

        <div>
          <input
            type="text"
            placeholder="Your Name"
            value={name1}
            onChange={(e) => setName1(e.target.value)}
            style={{
              width: "90%",
              padding: "0.6rem",
              margin: "0.5rem 0",
              border: "none",
              borderRadius: "10px",
              fontSize: "1rem"
            }}
          />
          <input
            type="text"
            placeholder="Partner's Name"
            value={name2}
            onChange={(e) => setName2(e.target.value)}
            style={{
              width: "90%",
              padding: "0.6rem",
              margin: "0.5rem 0",
              border: "none",
              borderRadius: "10px",
              fontSize: "1rem"
            }}
          />
          <button
            onClick={calculateLove}
            style={{
              marginTop: "1rem",
              padding: "0.6rem 1.5rem",
              backgroundColor: "#fff",
              color: "#e91e63",
              border: "none",
              fontWeight: "bold",
              borderRadius: "10px",
              cursor: "pointer"
            }}
          >
            Check Compatibility
          </button>
        </div>

        {result && (
          <div style={{ marginTop: "2rem" }}>
            <h2>
              {name1} ❤️ {name2}
            </h2>
            <p
              style={{
                fontSize: "2rem",
                fontWeight: "bold",
                margin: "0.5rem 0"
              }}
            >
              {result.percent}% Match
            </p>
            <p
              style={{
                fontStyle: "italic",
                color: "#fffbe0"
              }}
            >
              "{result.message}"
            </p>
            <div
              style={{
                display: "flex",
                justifyContent: "center",
                gap: "1rem",
                marginTop: "1rem"
              }}
            >
              <button
                onClick={copyToClipboard}
                style={{
                  background: "rgba(255,255,255,0.9)",
                  color: "#d81b60",
                  border: "none",
                  padding: "0.5rem 1rem",
                  borderRadius: "12px",
                  cursor: "pointer"
                }}
              >
                📋 Copy
              </button>
              <button
                onClick={shareOnWhatsApp}
                style={{
                  background: "rgba(255,255,255,0.9)",
                  color: "#d81b60",
                  border: "none",
                  padding: "0.5rem 1rem",
                  borderRadius: "12px",
                  cursor: "pointer"
                }}
              >
                📱 WhatsApp
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
