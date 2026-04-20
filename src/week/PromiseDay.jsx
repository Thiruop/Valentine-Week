import React, { useEffect, useRef } from "react";
import styles from "../css/PromiseDay.module.css";
import standing from "../assets/standing.png";
import PinkyPromise from "../assets/PinkyPromise.png";

const PromiseDay = () => {
  const box2Ref = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            box2Ref.current.classList.add(styles.show);
          }
        });
      },
      { threshold: 0.3 },
    );

    if (box2Ref.current) {
      observer.observe(box2Ref.current);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <div className={styles.wrapper}>
      {/* BOX 1 */}
      <div className={styles.box1}>
        <div className={styles.image}>
          <img src={standing} alt="promise day" />
        </div>

        <div className={styles.content}>
          <h1>Happy Promise Day 🤞</h1>
          <p>— Priya Dharshini 💗</p>
        </div>
      </div>

      {/* BOX 2 */}
      <div className={styles.box2} ref={box2Ref}>
        <div className={styles.content}>
          <h2>
            The day I met you, I thought you are my future, so I will follow you
            for the rest of my life 🤍
          </h2>
        </div>

        <div className={styles.image}>
          <img src={PinkyPromise} alt="pinky promise" />
        </div>
      </div>
    </div>
  );
};

export default PromiseDay;
