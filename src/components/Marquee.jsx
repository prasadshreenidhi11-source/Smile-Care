import React from "react";
import "./Marquee.css";

const messages = [
  "CONFIDENT SMILES",
  "MODERN DENTISTRY",
  "PERSONALIZED CARE",
  "HEALTHY TEETH",
  "SMILE WITH CONFIDENCE",
];

function Marquee() {
  return (
    <section className="dental-marquee">
      <div className="marquee-track">
        {[...messages, ...messages].map((message, index) => (
          <React.Fragment key={index}>
            <span>{message}</span>
            <i>✦</i>
          </React.Fragment>
        ))}
      </div>
    </section>
  );
}

export default Marquee;