import React, { useState, useEffect } from "react";

const Testimonials = () => {
  const [testimonials, setTestimonials] = useState([]);
  const [name, setName] = useState("");
  const [message, setMessage] = useState("");
  const [rating, setRating] = useState(0);

  useEffect(() => {
    // Remove default body margins/padding to eliminate scrollbars or gaps
    document.body.style.margin = "0";
    document.body.style.padding = "0";
    document.documentElement.style.margin = "0";
    document.documentElement.style.padding = "0";
  }, []);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (name && message && rating) {
      const newTestimonial = {
        id: Date.now(),
        name,
        message,
        rating,
      };
      setTestimonials([newTestimonial, ...testimonials]);
      setName("");
      setMessage("");
      setRating(0);
    } else {
      alert("Please fill out all fields.");
    }
  };

  // ✅ Fixed background layout: covers entire screen, no black edges
  const backgroundStyle = {
    position: "fixed",
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    background: "linear-gradient(135deg, #667eea, #764ba2, #e85d75)",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    padding: "20px",
    overflowY: "auto",
  };

  const containerStyle = {
    width: "90%",
    maxWidth: "400px",
    padding: "25px",
    background: "linear-gradient(135deg, rgba(58,28,113,0.95), rgba(215,109,119,0.95), rgba(255,175,123,0.95))",
    borderRadius: "18px",
    color: "#fff",
    fontFamily: "Segoe UI, sans-serif",
    boxShadow: "0 8px 20px rgba(0,0,0,0.4)",
    textAlign: "center",
  };

  const formStyle = {
    display: "flex",
    flexDirection: "column",
    gap: "12px",
    marginBottom: "25px",
  };

  const inputStyle = {
    padding: "10px",
    borderRadius: "10px",
    border: "none",
    fontSize: "15px",
    outline: "none",
  };

  const buttonStyle = {
    padding: "10px",
    background: "#0f2027",
    color: "#fff",
    border: "none",
    borderRadius: "10px",
    cursor: "pointer",
    fontWeight: "bold",
    letterSpacing: "1px",
    transition: "0.3s",
  };

  const testimonialStyle = {
    background: "rgba(255, 255, 255, 0.15)",
    padding: "15px",
    borderRadius: "10px",
    marginBottom: "12px",
  };

  const starStyle = {
    color: "#ffeb3b",
    marginRight: "2px",
    fontSize: "18px",
  };

  return (
    <div style={backgroundStyle}>
      <div style={containerStyle}>
        <h2 style={{ marginBottom: "20px" }}>💬 Testimonials</h2>

        <form style={formStyle} onSubmit={handleSubmit}>
          <input
            type="text"
            placeholder="Your Name"
            value={name}
            style={inputStyle}
            onChange={(e) => setName(e.target.value)}
          />
          <textarea
            placeholder="Your Feedback"
            value={message}
            style={{ ...inputStyle, height: "80px", resize: "none" }}
            onChange={(e) => setMessage(e.target.value)}
          />
          <select
            value={rating}
            style={inputStyle}
            onChange={(e) => setRating(Number(e.target.value))}
          >
            <option value={0}>Rate Us</option>
            {[1, 2, 3, 4, 5].map((r) => (
              <option key={r} value={r}>
                {r} Star{r > 1 ? "s" : ""}
              </option>
            ))}
          </select>
          <button type="submit" style={buttonStyle}>
            Submit ✨
          </button>
        </form>

        {testimonials.map((t) => (
          <div key={t.id} style={testimonialStyle}>
            <strong>{t.name}</strong>
            <p>{t.message}</p>
            <div>
              {Array.from({ length: t.rating }).map((_, i) => (
                <span key={i} style={starStyle}>★</span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Testimonials;
