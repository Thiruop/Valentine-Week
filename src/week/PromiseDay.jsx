import React, { useEffect, useRef } from "react";
import standing from "../assets/standing.png";
import PinkyPromise from "../assets/PinkyPromise.png";
import "../css/PromiseDay.css";

const PromiseDay = () => {
  const box2Ref = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            box2Ref.current.classList.add("show");
          }
        });
      },
      {
        threshold: 0.3, // trigger when 30% visible
      },
    );

    if (box2Ref.current) {
      observer.observe(box2Ref.current);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <>
      <div className="box1">
        <div className="image">
          <img src={standing} alt="valentine" />
        </div>

        <div className="content">
          <h1>Happy Promise Day🤞</h1>
          <p>-- Priya Dharshini💗</p>
        </div>
      </div>

      <div className="box2" ref={box2Ref}>
        <div className="content">
          <h2>
            The Day I met you, I thought you are my future, so I will follow you
            for the rest of my life 🤍
          </h2>
        </div>

        <div className="image">
          <img src={PinkyPromise} alt="promise" />
        </div>
      </div>
    </>
  );
};

export default PromiseDay;
