import { Link } from "react-router-dom";
import "./NewYear.css";

const COLORS = ["#ffd166", "#ff4d8d", "#4cc9f0", "#80ed99", "#c77dff", "#ff9f1c"];

// 80 confetti pieces, each with a random position, size and speed.
// They are created outside the component so they are made only once.
const CONFETTI = Array.from({ length: 80 }, (_, i) => ({
  id: i,
  left: `${Math.random() * 100}%`,
  width: `${6 + Math.random() * 6}px`,
  height: `${10 + Math.random() * 8}px`,
  backgroundColor: COLORS[i % COLORS.length],
  animationDuration: `${4 + Math.random() * 5}s`,
  // A negative delay means confetti is already falling when the page opens
  animationDelay: `-${Math.random() * 9}s`,
}));

// Where each firework appears, its colour, and when it starts
const FIREWORKS = [
  { top: "18%", left: "16%", color: "#ffd166", delay: "0s" },
  { top: "22%", left: "84%", color: "#ff4d8d", delay: "0.8s" },
  { top: "72%", left: "12%", color: "#4cc9f0", delay: "1.6s" },
  { top: "76%", left: "88%", color: "#80ed99", delay: "0.4s" },
  { top: "10%", left: "55%", color: "#c77dff", delay: "1.2s" },
  { top: "90%", left: "45%", color: "#ff9f1c", delay: "2s" },
];

// 18 sparks per firework, spread evenly around a circle (every 20 degrees)
const SPARK_ANGLES = Array.from({ length: 18 }, (_, i) => i * 20);

function NewYear() {
  return (
    <main className="ny-page">
      {/* Decorations only, so screen readers skip them */}
      <div className="ny-effects" aria-hidden="true">
        {FIREWORKS.map((firework) => (
          <div
            key={firework.color}
            className="ny-firework"
            style={{
              top: firework.top,
              left: firework.left,
              "--color": firework.color,
              "--delay": firework.delay,
            }}
          >
            {SPARK_ANGLES.map((angle) => (
              <span key={angle} style={{ "--angle": `${angle}deg` }} />
            ))}
          </div>
        ))}

        {CONFETTI.map(({ id, ...style }) => (
          <i key={id} className="ny-confetti" style={style} />
        ))}
      </div>

      <section className="ny-card">
        <h1 className="ny-title">🎉 Happy New Year 2027! 🎉</h1>
        <h2 className="ny-subtitle">Welcome to a New Beginning!</h2>

        <p className="ny-message">
          We're so glad you're here. May this year bring you good health, new
          friendships, fresh ideas and many reasons to smile.
        </p>

        <blockquote className="ny-quote">
          <p>"Ring out the old, ring in the new."</p>
          <cite>Alfred, Lord Tennyson</cite>
        </blockquote>

        <Link to="/" className="ny-button">
          Back to Login
        </Link>
      </section>
    </main>
  );
}

export default NewYear;
