import React, { useState, useRef } from "react";
import Confetti from "react-confetti";

const spinSoundUrl =
  "https://actions.google.com/sounds/v1/cartoon/wood_plank_flicks.ogg";
const winSoundUrl =
  "https://actions.google.com/sounds/v1/cartoon/clang_and_wobble.ogg";

const meanings = {
  "Love ❤️": {
    past: "You have experienced deep connections and learned important lessons in relationships.",
    present: "Romantic energies are vibrant; be open to new or renewed love.",
    future: "A meaningful relationship or personal growth in love is on the horizon.",
  },
  "Career 💼": {
    past: "Your past efforts laid a solid foundation for your professional path.",
    present: "Current opportunities require focus and dedication.",
    future: "Success and advancement are likely if you stay committed.",
  },
  "Health 🍎": {
    past: "You've learned valuable habits for your well-being.",
    present: "Focus on balance and self-care in body and mind.",
    future: "Good health is achievable with mindful choices.",
  },
  "Wealth 💰": {
    past: "Financial lessons from the past guide your spending.",
    present: "Opportunities to grow your resources are emerging.",
    future: "Prosperity and abundance may soon follow.",
  },
  "Surprise 🎉": {
    past: "Unexpected events have shaped your resilience.",
    present: "Be ready for delightful surprises.",
    future: "Exciting new developments will brighten your path.",
  },
  "Travel ✈️": {
    past: "Your journeys have broadened your perspective.",
    present: "Adventure calls — consider new places or experiences.",
    future: "Travel opportunities will expand your horizons.",
  },
  "Luck 🍀": {
    past: "Fortune has smiled on you in past endeavors.",
    present: "Good luck surrounds your current choices.",
    future: "A lucky break could change your life soon.",
  },
  "New Beginnings 🌅": {
    past: "Old chapters have closed, making way for fresh starts.",
    present: "Embrace change and step into new opportunities.",
    future: "A promising new journey awaits you.",
  },
};

export default function SpinWheel({
  segments = [
    "Love ❤️",
    "Career 💼",
    "Health 🍎",
    "Wealth 💰",
    "Surprise 🎉",
    "Travel ✈️",
    "Luck 🍀",
    "New Beginnings 🌅",
  ],
  colors = ["#ffde59", "#ffd633"],
  size = 300,
  spinDuration = 4000,
  spinsCount = 5,
}) {
  const [spinning, setSpinning] = useState(false);
  const [result, setResult] = useState(null);
  const [confettiOn, setConfettiOn] = useState(false);
  const wheelRef = useRef(null);

  const spinSound = useRef(null);
  const winSound = useRef(null);

  const spin = () => {
    if (spinning) return;

    setResult(null);
    setConfettiOn(false);
    setSpinning(true);

    const numSegments = segments.length;
    const randomIndex = Math.floor(Math.random() * numSegments);
    const segmentAngle = 360 / numSegments;

    const finalRotation =
      spinsCount * 360 +
      (360 - randomIndex * segmentAngle) -
      segmentAngle / 2;

    spinSound.current?.play();

    if (wheelRef.current) {
      wheelRef.current.style.transition = `transform ${spinDuration}ms ease-out`;
      wheelRef.current.style.transform = `rotate(${finalRotation}deg)`;
    }

    setTimeout(() => {
      setResult(segments[randomIndex]);
      setSpinning(false);
      setConfettiOn(true);
      winSound.current?.play();

      if (wheelRef.current) {
        wheelRef.current.style.transition = "none";
        wheelRef.current.style.transform = `rotate(${
          (360 - randomIndex * segmentAngle) - segmentAngle / 2
        }deg)`;
      }
    }, spinDuration);
  };

  return (
    <>
      <style>{`
        body {
          margin: 0;
          padding: 0;
          background: url('https://img.freepik.com/free-photo/copy-space-pine-needles-with-mistletoe_23-2148705936.jpg?t=st=1747196175~exp=1747199775~hmac=d9a3e7ad01c6b0ca46b42f0d97100a3da4173160f8d0d756116ebd619c8ec647') no-repeat center center fixed;
          background-size: cover;
          font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
          color: #fff;
          text-align: center;
          user-select: none;
        }

        button:disabled {
          opacity: 0.6;
        }
      `}</style>

      <h2 style={{ marginTop: 40, textShadow: "0 0 8px #000" }}>
        🔮 Spin the Wheel to Predict Your Future
      </h2>

      <div
        ref={wheelRef}
        style={{
          margin: "30px auto",
          width: size,
          height: size,
          borderRadius: "50%",
          border: `10px solid ${colors[0]}`,
          position: "relative",
          overflow: "hidden",
          background: "#fff",
          boxShadow: "0 0 20px rgba(0, 0, 0, 0.8)",
        }}
      >
        {segments.map((segment, i) => {
          const angle = (360 / segments.length) * i;
          return (
            <div
              key={i}
              style={{
                position: "absolute",
                width: "50%",
                height: "50%",
                top: "50%",
                left: "50%",
                transformOrigin: "0% 0%",
                transform: `rotate(${angle}deg) skewY(-${90 - 360 / segments.length}deg)`,
                background: colors[i % colors.length],
                border: "1px solid #fff",
                display: "flex",
                alignItems: "center",
                justifyContent: "flex-start",
                paddingLeft: 15,
                fontWeight: "bold",
                color: "#333",
                fontSize: "0.85rem",
              }}
            >
              <span
                style={{
                  transform: `skewY(${90 - 360 / segments.length}deg) rotate(${
                    360 / segments.length / 2
                  }deg)`,
                }}
              >
                {segment}
              </span>
            </div>
          );
        })}

        <div
          style={{
            position: "absolute",
            top: -10,
            left: "50%",
            marginLeft: -10,
            width: 0,
            height: 0,
            borderLeft: "10px solid transparent",
            borderRight: "10px solid transparent",
            borderBottom: `20px solid ${colors[1] || "#ff3c78"}`,
            zIndex: 10,
          }}
        />
      </div>

      <button
        onClick={spin}
        disabled={spinning}
        style={{
          marginTop: 20,
          padding: "10px 20px",
          fontSize: "1.1rem",
          backgroundColor: colors[1] || "#ff3c78",
          color: "#fff",
          border: "none",
          borderRadius: 6,
          cursor: spinning ? "not-allowed" : "pointer",
          boxShadow: "0 0 10px rgba(0,0,0,0.4)",
        }}
      >
        {spinning ? "Spinning..." : "Spin"}
      </button>

      {result && (
        <div
          style={{
            marginTop: 30,
            fontSize: "1.3rem",
            fontWeight: "bold",
            color: "#ffd700",
            textShadow: "0 0 8px #000",
          }}
          aria-live="polite"
        >
          Your prediction: {result}

          <div
            style={{
              marginTop: 20,
              fontSize: "1rem",
              fontWeight: "normal",
              color: "#fff",
              textShadow: "0 0 5px #000",
              maxWidth: 500,
              marginLeft: "auto",
              marginRight: "auto",
              textAlign: "left",
              backgroundColor: "rgba(0,0,0,0.3)",
              borderRadius: 10,
              padding: "15px 20px",
            }}
          >
            <h3>Past</h3>
            <p>{meanings[result]?.past || "Meaning not found."}</p>
            <h3>Present</h3>
            <p>{meanings[result]?.present || "Meaning not found."}</p>
            <h3>Future</h3>
            <p>{meanings[result]?.future || "Meaning not found."}</p>
          </div>
        </div>
      )}

      {confettiOn && (
        <Confetti
          width={window.innerWidth}
          height={window.innerHeight}
          recycle={false}
          numberOfPieces={200}
        />
      )}

      <audio ref={spinSound} src={spinSoundUrl} preload="auto" />
      <audio ref={winSound} src={winSoundUrl} preload="auto" />
    </>
  );
}
