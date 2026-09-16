import React, { useEffect, useRef } from "react";
import "./About.css";

function About() {
  const imageRef = useRef(null);

  useEffect(() => {
    const handleScroll = () => {
      if (!imageRef.current) return;

      const rect = imageRef.current.getBoundingClientRect();
      const windowHeight = window.innerHeight;

      const progress =
        (windowHeight - rect.top) /
        (windowHeight + rect.height);

      const clamped = Math.max(0, Math.min(1, progress));

      const move = (clamped - 0.5) * 25;

      imageRef.current.style.transform =
        `scale(1.04) translateY(${move}px)`;
    };

    window.addEventListener("scroll", handleScroll);
    handleScroll();

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  return (
    <section className="about-section" id="about">

      {/* CENTER HEADING */}

      <div className="about-heading">

        <span className="about-eyebrow">
          ABOUT DENTIA
        </span>

        <h2>
          Where modern dentistry meets{" "}
          <em>genuine care.</em>
        </h2>

      </div>


      {/* CONTENT + IMAGE */}

      <div className="about-container">

        {/* LEFT CONTENT */}

        <div className="about-content">

          <p className="about-description">
            We believe exceptional dentistry is about more than
            healthy teeth. It's about creating a comfortable
            experience, building lasting trust, and helping every
            patient smile with confidence.
          </p>

          <p className="about-description secondary">
            From routine care to complete smile transformations,
            our team combines modern technology with a
            personalised approach designed around you.
          </p>


          {/* HIGHLIGHTS */}

          <div className="about-highlights">

            <div className="about-highlight">

              <div className="highlight-number">
                01
              </div>

              <div>
                <h4>Modern Technology</h4>

                <p>
                  Advanced tools for precise,
                  comfortable treatment.
                </p>
              </div>

            </div>


            <div className="about-highlight">

              <div className="highlight-number">
                02
              </div>

              <div>
                <h4>Experienced Team</h4>

                <p>
                  Skilled professionals focused
                  on your individual needs.
                </p>
              </div>

            </div>


            <div className="about-highlight">

              <div className="highlight-number">
                03
              </div>

              <div>
                <h4>Patient First</h4>

                <p>
                  Personalised care from your
                  first visit to your final result.
                </p>
              </div>

            </div>

          </div>


          {/* BUTTON */}

          <a
            href="#team"
            className="about-button"
          >
            <span>Meet Our Team</span>

            <span className="about-arrow">
              ↗
            </span>
          </a>

        </div>


        {/* RIGHT IMAGE */}

        <div className="about-visual">

          <div className="about-image-frame">

            <img
              ref={imageRef}
              src="https://images.unsplash.com/photo-1559839734-2b71ea197ec2?auto=format&fit=crop&w=1200&q=90"
              alt="Professional woman doctor"
            />

          </div>


          {/* EXPERIENCE CARD */}

          <div className="about-experience">

            <div className="experience-top">

              <span>
                EXPERIENCE
              </span>

              <span className="experience-star">
                ✦
              </span>

            </div>

            <strong>
              15+
            </strong>

            <p>
              Years of
              <br />
              Excellence
            </p>

          </div>


          {/* FLOATING LABEL */}

          <div className="about-floating-label">

            <span></span>

            Patient-focused care

          </div>

        </div>

      </div>

    </section>
  );
}

export default About;