import React, { useState, useEffect } from "react";

const cardsCount = 5;

const moodCards = [
  {
    mood: "Happy",
    image: "/public/images/happy.jpg",
    meaning: "Happiness is around you today.",
    bgColor: "#ffeb3b",
  },
  {
    mood: "Sad",
    image: "/public/images/sad.jpg",
    meaning: "Take some time for self-care.",
    bgColor: "#90caf9",
  },
  {
    mood: "Excited",
    image: "/public/images/excited.webp",
    meaning: "An exciting event is coming soon!",
    bgColor: "#ff7043",
  },
  {
    mood: "Calm",
    image: "/public/images/calm.jpg",
    meaning: "Peaceful energy surrounds your day.",
    bgColor: "#a5d6a7",
  },
  {
    mood: "Focused",
    image: "/public/images/focused.webp",
    meaning: "Concentration brings great results.",
    bgColor: "#ce93d8",
  },
  {
    mood: "Romantic",
    image: "/public/images/romantic.avif",
    meaning: "Love is on the horizon, open your heart.",
    bgColor: "#f48fb1",
  },
  {
    mood: "Confused",
    image: "/public/images/confused.jpg",
    meaning: "Take your time; clarity will come soon.",
    bgColor: "#b0bec5",
  },
  {
    mood: "Motivated",
    image: "/public/images/motivated.webp",
    meaning: "Your motivation is your greatest asset today.",
    bgColor: "#81c784",
  },
  {
    mood: "Thoughtful",
    image: "/public/images/thoughtful.jpg",
    meaning: "Deep thoughts will lead to great ideas.",
    bgColor: "#ffe082",
  },
];

export default function Predict() {
  const [fullName, setFullName] = useState("");
  const [dob, setDob] = useState("");
  const [isThrowing, setIsThrowing] = useState(false);
  const [selectedCard, setSelectedCard] = useState(null);
  const [throwStyles, setThrowStyles] = useState([]);
  const [flipped, setFlipped] = useState(false);
  const [showCard, setShowCard] = useState(false);
  const [fadeIn, setFadeIn] = useState(false);

  const calculateThrowStyle = (index) => {
    const spread = 60;
    const baseX = 200;
    const baseY = 60;
    const angle = ((index - (cardsCount - 1) / 2) * spread) / (cardsCount - 1);
    const rad = (angle * Math.PI) / 180;
    const x = baseX * Math.cos(rad);
    const y = baseY * Math.sin(rad);
    return {
      transform: `translate(${x}px, ${-y}px) rotate(${angle}deg)`,
      opacity: 0,
      transition: "transform 1s ease, opacity 1s ease",
    };
  };

  const playFlipSound = () => {
    const audio = new Audio("/sounds/flip.mp3"); // Make sure you have this file in your public/sounds folder
    audio.play();
  };

  const throwCards = () => {
    setIsThrowing(true);
    setThrowStyles(Array(cardsCount).fill({ transform: "none", opacity: 1 }));

    for (let i = 0; i < cardsCount; i++) {
      setTimeout(() => {
        setThrowStyles((prev) => {
          const updated = [...prev];
          updated[i] = calculateThrowStyle(i);
          return updated;
        });
      }, i * 150);
    }

    setTimeout(() => {
      const random = Math.floor(Math.random() * moodCards.length);
      setSelectedCard(moodCards[random]);
      setThrowStyles([]);
      setIsThrowing(false);
      setShowCard(true);
    }, cardsCount * 150 + 1000);
  };

  const handlePredict = (e) => {
    e.preventDefault();
    if (!fullName.trim() || !dob) {
      alert("Please enter both full name and date of birth.");
      return;
    }

    setShowCard(false);
    setSelectedCard(null);
    setFlipped(false);
    setFadeIn(false);
    throwCards();
  };

  const handleDrawAgain = () => {
    setShowCard(false);
    setSelectedCard(null);
    setFlipped(false);
    setFadeIn(false);
    throwCards();
  };

  const handleResetAll = () => {
    setFullName("");
    setDob("");
    setSelectedCard(null);
    setFlipped(false);
    setShowCard(false);
    setIsThrowing(false);
    setThrowStyles([]);
    setFadeIn(false);
  };

  useEffect(() => {
    let flipTimer;
    let hideTimer;

    if (showCard) {
      flipTimer = setTimeout(() => {
        setFlipped(true);
        playFlipSound();
        setFadeIn(true);
      }, 300);

      hideTimer = setTimeout(() => {
        setShowCard(false);
        setSelectedCard(null);
        setFlipped(false);
        setFullName("");
        setDob("");
        setFadeIn(false);
      }, 180000); // 3 minutes
    }

    return () => {
      clearTimeout(flipTimer);
      clearTimeout(hideTimer);
    };
  }, [showCard]);

  return (
    <div
      style={{
        ...styles.container,
        backgroundColor: selectedCard ? selectedCard.bgColor : "#f08080",
        transition: "background-color 1s ease",
      }}
    >
      <h2>🃏 Predict My Mood</h2>

      {!showCard && (
        <form onSubmit={handlePredict} style={styles.form}>
          <input
            type="text"
            placeholder="Full Name"
            value={fullName}
            onChange={(e) => setFullName(e.target.value)}
            style={styles.input}
            disabled={isThrowing}
            required
          />
          <input
            type="date"
            value={dob}
            onChange={(e) => setDob(e.target.value)}
            style={styles.input}
            disabled={isThrowing}
            required
          />
          <button type="submit" disabled={isThrowing} style={styles.button}>
            {isThrowing ? "Throwing Cards..." : "Predict"}
          </button>
        </form>
      )}

      <div style={styles.cardPile}>
        {!showCard &&
          throwStyles.length > 0 &&
          Array(cardsCount)
            .fill(0)
            .map((_, i) => (
              <div
                key={i}
                style={{
                  ...styles.card,
                  ...throwStyles[i],
                  zIndex: cardsCount - i,
                }}
              >
                🂠
              </div>
            ))}

        {showCard && selectedCard && (
          <div style={styles.flipCard}>
            <div
              className={`flipCardInner${flipped ? " flipped" : ""}`}
              style={styles.flipCardInner}
            >
              <div style={{ ...styles.card, ...styles.front }}>
                <img src="/images/back.jpg" alt="Card Back" style={styles.img} />
              </div>
              <div style={{ ...styles.card, ...styles.back }}>
                <img
                  src={selectedCard.image}
                  alt={selectedCard.mood}
                  style={styles.img}
                />
              </div>
            </div>
            <div
              style={{
                ...styles.meaning,
                opacity: fadeIn ? 1 : 0,
                transition: "opacity 1s ease",
              }}
            >
              <h3>{selectedCard.mood}</h3>
              <p>{selectedCard.meaning}</p>

              <div style={{ marginTop: "1rem" }}>
                <button style={styles.smallButton} onClick={handleDrawAgain}>
                  Draw Again
                </button>
                <button
                  style={{
                    ...styles.smallButton,
                    backgroundColor: "#dc3545",
                    marginLeft: "10px",
                  }}
                  onClick={handleResetAll}
                >
                  Reset All
                </button>
              </div>
            </div>
          </div>
        )}
      </div>

      <style>{`
        .flipCardInner {
          transition: transform 0.8s ease;
          transform-style: preserve-3d;
          position: relative;
          width: 120px;
          height: 160px;
        }

        .flipCardInner.flipped {
          transform: rotateY(180deg);
        }
      `}</style>
    </div>
  );
}

const styles = {
  container: {
    maxWidth: "450px",
    margin: "2rem auto",
    textAlign: "center",
    fontFamily: "sans-serif",
    padding: "1rem",
    borderRadius: "10px",
  },
  form: {
    marginBottom: "1.5rem",
  },
  input: {
    width: "100%",
    padding: "10px",
    margin: "8px 0",
    fontSize: "1rem",
    borderRadius: "5px",
    border: "1px solid #ccc",
  },
  button: {
    padding: "10px 20px",
    fontSize: "1rem",
    borderRadius: "5px",
    border: "none",
    backgroundColor: "#007bff",
    color: "white",
    cursor: "pointer",
  },
  smallButton: {
    padding: "6px 14px",
    fontSize: "0.9rem",
    borderRadius: "4px",
    border: "none",
    backgroundColor: "#007bff",
    color: "white",
    cursor: "pointer",
  },
  cardPile: {
    position: "relative",
    width: "180px",
    height: "200px",
    margin: "1rem auto",
    perspective: "1000px",
  },
  card: {
    width: "120px",
    height: "160px",
    borderRadius: "10px",
    backgroundColor: "#fff",
    boxShadow: "0 6px 15px rgba(0,0,0,0.3)",
    position: "absolute",
    top: "50%",
    left: "50%",
    marginTop: "-80px",
    marginLeft: "-60px",
    backfaceVisibility: "hidden",
    overflow: "hidden",
  },
  flipCard: {
    position: "absolute",
    top: "50%",
    left: "50%",
    width: "120px",
    height: "160px",
    marginTop: "-80px",
    marginLeft: "-60px",
    perspective: "1000px",
  },
  flipCardInner: {
    width: "100%",
    height: "100%",
    position: "relative",
    textAlign: "center",
    transformStyle: "preserve-3d",
  },
  front: {
    transform: "rotateY(0deg)",
  },
  back: {
    transform: "rotateY(180deg)",
  },
  img: {
    width: "100%",
    height: "100%",
    objectFit: "cover",
  },
  meaning: {
    marginTop: "1rem",
  },
};    
