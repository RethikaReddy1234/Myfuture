import React, { useEffect } from "react";

const About = () => {
  useEffect(() => {
    document.body.style.margin = "0";
    document.body.style.padding = "0";
    document.body.style.background =
      "url('https://www.shutterstock.com/image-vector/monochromatic-green-gradient-mesh-background-260nw-1728794668.jpg') no-repeat center center fixed";
    document.body.style.backgroundSize = "cover";
    document.body.style.fontFamily = "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif";
    document.body.style.color = "#fff";
    document.body.style.textAlign = "center";
    document.body.style.userSelect = "none";

    return () => {
      document.body.style = "";
    };
  }, []);

  return (
    <>
      <style>{`
        .about-section {
          max-width: 800px;
          margin: 3rem auto;
          padding: 1rem 2rem;
          background: rgba(0, 0, 0, 0.5);
          border-radius: 12px;
          box-shadow: 0 0 12px rgba(255, 255, 255, 0.2);
          backdrop-filter: blur(4px);
        }

        h1 {
          font-size: 3rem;
          margin-top: 2rem;
          text-shadow: 2px 2px 6px black;
        }

        h2 {
          font-size: 1.8rem;
          color: #ffb6ff;
        }

        p, li {
          font-size: 1.2rem;
          line-height: 1.6;
          color: #eee;
        }

        ul {
          padding-left: 0;
          list-style: none;
        }

        ul li::before {
          content: "🔹 ";
        }
      `}</style>

      <h1>About Predict My Future 🔮</h1>

      <div className="about-section">
        <h2>🌌 What is Predict My Future?</h2>
        <p>
          <strong>Predict My Future</strong> is a mystical web application built to explore the cosmic energies surrounding you. Whether you're looking for guidance, clarity, or fun, this app lets you experience personalized predictions through various engaging tools based on your name, birth date, and vibes.
        </p>
      </div>

      <div className="about-section">
        <h2>✨ How It Works</h2>
        <p>
          The app uses your input (like name and date of birth) to derive zodiac signs and generate mood-based or love-based predictions. Each feature is designed to tap into different cosmic aspects:
        </p>
        <ul>
          <li><strong>TarotCards</strong> – Flip and reveal daily guidance</li>
          <li><strong>Love Calculator</strong> – Check romantic compatibility</li>
          <li><strong>Spin Wheel</strong> – Spin your luck and unlock a surprise</li>
          <li><strong>Testimonials</strong> – See how others have felt about their journey</li>
          <li><strong>Chatai</strong> – Your cosmic chatbot guide</li>
          <li><strong>Predict My Mood</strong> – see your status of mood</li>


        </ul>
      </div>

      <div className="about-section">
        <h2>🛠 Technologies Used</h2>
        <ul>
          <li>React (JSX Components)</li>
          <li>Framer Motion for animations</li>
          <li>JavaScript logic for zodiac/mood/love prediction</li>
          <li>CSS + Galaxy Background Theme</li>
          <li>Login / Signup system with form validation</li>
        </ul>
      </div>

      <div className="about-section">
        <h2>🔐 Authentication & UI</h2>
        <p>
          The app supports user login and signup functionality to personalize user experiences. Themed with dark cosmic aesthetics, users are immersed in an engaging interface from the first click.
        </p>
      </div>

      <div className="about-section">
        <h2>🚀 Motivation Behind the Project</h2>
        <p>
          This app was built as part of a MERN internship journey to combine creative frontend development with a touch of mystical fun. Each feature was designed with care to make user interaction both engaging and spiritually refreshing.
        </p>
      </div>

      <div className="about-section">
        <h2>🌠 Future Enhancements</h2>
        <ul>
          <li>API-based real-time horoscope feed</li>
          <li>Voice-based fortune interaction</li>
          <li>User profile with saved prediction history</li>
          <li>More advanced card spreads (Celtic Cross, etc.)</li>
        </ul>
      </div>

      <div className="about-section">
        <p style={{ fontStyle: "italic", color: "#ccc" }}>
          “In a world full of questions, let the stars whisper your answers.”
        </p>
        <p style={{ fontSize: "0.9rem", color: "#aaa" }}>
          Developed with ✨ and ☕ by a passionate intern on a mission to blend creativity, astrology, and technology.
        </p>
      </div>
    </>
  );
};

export default About;