import React, { useState, useEffect, useRef } from "react";
import axios from "axios";

const PayPalButton = ({ amountUSD, onSuccess }) => {
  const paypalRef = useRef();
  const rendered = useRef(false);

  useEffect(() => {
    if (!window.paypal || rendered.current) return;

    window.paypal
      .Buttons({
        style: {
          layout: "vertical",
          color: "gold",
          shape: "rect",
          label: "pay",
        },
        createOrder: (data, actions) =>
          actions.order.create({
            purchase_units: [
              {
                description: "Astrology Chat Extension",
                amount: {
                  currency_code: "USD",
                  value: amountUSD,
                },
              },
            ],
          }),
        onApprove: async (data, actions) => {
          await actions.order.capture();
          alert("✅ Payment successful!");
          onSuccess();
        },
        onError: (err) => {
          console.error("PayPal error:", err);
          alert("❌ Payment failed.");
        },
      })
      .render(paypalRef.current);

    rendered.current = true;
  }, [amountUSD, onSuccess]);

  return <div ref={paypalRef} />;
};

const Astrologist = () => {
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState("");
  const [timeLeft, setTimeLeft] = useState(120); // 2 mins
  const [chatEnded, setChatEnded] = useState(false);
  const [loading, setLoading] = useState(false);
  const [selectedPlan, setSelectedPlan] = useState(null);
  const messagesEndRef = useRef(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  useEffect(() => {
    if (timeLeft <= 0) {
      setChatEnded(true);
      setMessages((prev) => [
        ...prev,
        {
          sender: "astro",
          text: "🕒 Your 2-minute free session has ended. Please choose a plan to continue.",
          id: Date.now(),
        },
      ]);
      return;
    }

    const timer = setInterval(() => setTimeLeft((t) => t - 1), 1000);
    return () => clearInterval(timer);
  }, [timeLeft]);

  const formatTime = (sec) => {
    const m = Math.floor(sec / 60).toString().padStart(2, "0");
    const s = (sec % 60).toString().padStart(2, "0");
    return `${m}:${s}`;
  };

  const plans = [
    { label: "₹50 (5 mins)", duration: 300, usd: "0.60" },
    { label: "₹100 (10 mins)", duration: 600, usd: "1.20" },
    { label: "₹150 (15 mins)", duration: 900, usd: "1.80" },
  ];

  const handleSend = async () => {
    if (!input.trim() || chatEnded) return;
    const question = input.trim();
    setInput("");
    setMessages((prev) => [...prev, { sender: "user", text: question, id: Date.now() }]);
    setLoading(true);

    try {
      const res = await axios.post("http://localhost:3000/api/predict-fallback", {
        question,
      });
      const reply = res.data.prediction || "🔮 The spirits are silent...";
      setMessages((prev) => [...prev, { sender: "astro", text: reply, id: Date.now() + 1 }]);
    } catch {
      setMessages((prev) => [
        ...prev,
        {
          sender: "astro",
          text: "⚠️ Network error. Try again later.",
          id: Date.now() + 1,
        },
      ]);
    } finally {
      setLoading(false);
    }
  };

  const onPaymentSuccess = (duration) => {
    setTimeLeft(duration);
    setChatEnded(false);
    setSelectedPlan(null);
    setMessages((prev) => [
      ...prev,
      {
        sender: "astro",
        text: "🌟 Welcome back! Let’s continue our journey...",
        id: Date.now(),
      },
    ]);
  };

  return (
    <>
      <style>{`
        body {
          background: url('https://img.freepik.com/free-photo/top-view-natural-pine-needles-white-copy-space_23-2148705868.jpg') no-repeat center center fixed;
          background-size: cover;
        }
        .chat-container {
          max-width: 320px;
          height: 75vh;
          margin: 40px auto;
          font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
          color: #fff;
          border-radius: 12px;
          padding: 20px;
          background: rgba(0, 0, 0, 0.75);
          display: flex;
          flex-direction: column;
          box-shadow: 0 8px 20px rgba(0, 0, 0, 0.5);
        }
        .timer {
          text-align: right;
          color: red;
          font-weight: bold;
        }
        .chat-box {
          flex-grow: 1;
          overflow-y: auto;
          padding: 10px;
          border-radius: 6px;
          background-color: rgba(255,255,255,0.1);
          margin-bottom: 10px;
          display: flex;
          flex-direction: column;
        }
        .message {
          padding: 10px 14px;
          margin-bottom: 8px;
          max-width: 85%;
          opacity: 0;
          animation: fadeIn 0.5s forwards;
          font-size: 15px;
        }
        @keyframes fadeIn {
          to { opacity: 1; }
        }
        .astro-msg {
          background-color: #8e44ad;
          color: #fff;
          border-radius: 16px 16px 16px 0;
          align-self: flex-start;
        }
        .user-msg {
          background-color: #3498db;
          color: #fff;
          border-radius: 16px 16px 0 16px;
          align-self: flex-end;
        }
        .input-area {
          display: flex;
          gap: 10px;
        }
        .input-area input {
          flex-grow: 1;
          padding: 10px;
          border-radius: 8px;
          border: 1px solid #ccc;
          font-size: 16px;
        }
        .input-area button {
          padding: 10px 18px;
          background-color: #26bc71;
          color: white;
          border: none;
          border-radius: 8px;
          font-size: 16px;
          cursor: pointer;
        }
        .plans {
          text-align: center;
          margin-top: 10px;
        }
        .plans button {
          margin: 6px;
          padding: 8px 14px;
          border-radius: 8px;
          border: none;
          background: #f39c12;
          color: white;
          cursor: pointer;
        }
      `}</style>

      <div className="chat-container">
        <h2 style={{ textAlign: "center", marginBottom: "10px" }}>🔮 Astrologer Chat</h2>
        <div className="timer">⏳ Time Left: {formatTime(timeLeft)}</div>

        <div className="chat-box">
          {messages.map((msg) => (
            <div
              key={msg.id}
              className={`message ${msg.sender === "astro" ? "astro-msg" : "user-msg"}`}
            >
              {msg.text}
            </div>
          ))}
          <div ref={messagesEndRef} />
        </div>

        {chatEnded ? (
          <div className="plans">
            <p>Choose a plan to continue:</p>
            {plans.map((plan, i) => (
              <button key={i} onClick={() => setSelectedPlan(plan)}>
                {plan.label}
              </button>
            ))}
            {selectedPlan && (
              <div style={{ marginTop: "10px" }}>
                <PayPalButton
                  amountUSD={selectedPlan.usd}
                  onSuccess={() => onPaymentSuccess(selectedPlan.duration)}
                />
              </div>
            )}
          </div>
        ) : (
          <div className="input-area">
            <input
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && handleSend()}
              placeholder="Type your message..."
            />
            <button onClick={handleSend} disabled={!input.trim() || loading}>
              {loading ? "..." : "Send"}
            </button>
          </div>
        )}
      </div>
    </>
  );
};

export default Astrologist;
