import React from "react";
import styles from "../css/KissDay.module.css";

export const KissDay = () => {
  const quotes = [
    "A kiss is a lovely trick designed by nature to stop words.",
    "Every kiss from you feels like a heartbeat wrapped in love.",
  ];

  return (
    <div
      className={styles.container}
      role="region"
      aria-label="Happy Kiss Day message"
    >
      <div className={styles.card}>
        <h1>Oi Chelam</h1>

        {quotes.map((quote, index) => (
          <p key={index}>{quote}</p>
        ))}

        <div className={styles.hearts}>Happy Kiss Day 💖</div>

        <span className={styles.srOnly}>
          Romantic message with quotes for Kiss Day celebration.
        </span>
      </div>
    </div>
  );
};
