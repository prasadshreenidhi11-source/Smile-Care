import React from "react";
import "./MissionVision.css";

function MissionVision() {
  return (
    <section className="mission-section" id="mission">

      {/* HEADING */}
      <div className="mission-heading">
        <span className="mission-eyebrow">
          OUR PURPOSE
        </span>

        <h2>
          Care with purpose.
          <br />
          <em>Dentistry with vision.</em>
        </h2>

        <p>
          Everything we do is guided by one simple belief —
          exceptional dental care should make you feel as
          good as your smile looks.
        </p>
      </div>


      {/* CARDS */}
      <div className="mission-cards">

        {/* MISSION */}
        <div className="purpose-card mission-card">

          <div className="purpose-top">
            <span>01</span>
            <div className="purpose-icon">✦</div>
          </div>

          <div className="purpose-content">

            <span className="purpose-label">
              OUR MISSION
            </span>

            <h3>
              Care that puts
              <br />
              <em>you first.</em>
            </h3>

            <p>
              To deliver modern, compassionate dental care
              that puts every patient's comfort, confidence,
              and long-term oral health first.
            </p>

          </div>

          <div className="purpose-bottom">
            <span>COMPASSIONATE CARE</span>
            <span>↗</span>
          </div>

        </div>


        {/* VISION */}
        <div className="purpose-card vision-card">

          <div className="purpose-top">
            <span>02</span>
            <div className="purpose-icon">↗</div>
          </div>

          <div className="purpose-content">

            <span className="purpose-label">
              OUR VISION
            </span>

            <h3>
              A future built
              <br />
              around <em>smiles.</em>
            </h3>

            <p>
              To create a future where exceptional dental
              care is accessible, comfortable, and inspires
              every person to smile with confidence.
            </p>

          </div>

          <div className="purpose-bottom">
            <span>CONFIDENT SMILES</span>
            <span>↗</span>
          </div>

        </div>

      </div>

    </section>
  );
}

export default MissionVision;