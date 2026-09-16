import React, { useRef, useState, useEffect } from "react";
import "./Results.css";

const cases = [
  {
    number: "01",
    title: "Complete Smile Restoration",
    category: "SMILE MAKEOVER",

    // BEFORE is the TOP half
    // AFTER is the BOTTOM half
    image:
      "https://www.tooth-tastic.com/brand_assets/before-after/1-1.webp",
  },

  {
    number: "02",
    title: "Cosmetic Smile Transformation",
    category: "COSMETIC DENTISTRY",

    image:
      "https://www.tooth-tastic.com/brand_assets/before-after/2-1-e1726048935501.webp",
  },

  {
    number: "03",
    title: "Full Smile Reconstruction",
    category: "RESTORATIVE DENTISTRY",

    image:
      "https://www.tooth-tastic.com/brand_assets/before-after/3-2.webp",
  },
];

function Results() {
  const [activeCase, setActiveCase] = useState(0);
  const [position, setPosition] = useState(50);

  const sliderRef = useRef(null);
  const dragging = useRef(false);

  const currentCase = cases[activeCase];

  const updateSlider = (clientX) => {
    if (!sliderRef.current) return;

    const rect = sliderRef.current.getBoundingClientRect();

    let percentage =
      ((clientX - rect.left) / rect.width) * 100;

    percentage = Math.max(
      0,
      Math.min(100, percentage)
    );

    setPosition(percentage);
  };

  const handlePointerDown = (event) => {
    dragging.current = true;

    sliderRef.current?.setPointerCapture?.(
      event.pointerId
    );

    updateSlider(event.clientX);
  };

  const handlePointerMove = (event) => {
    if (!dragging.current) return;

    updateSlider(event.clientX);
  };

  const handlePointerUp = (event) => {
    dragging.current = false;

    try {
      sliderRef.current?.releasePointerCapture?.(
        event.pointerId
      );
    } catch {
      // Pointer already released
    }
  };

  useEffect(() => {
    const stopDragging = () => {
      dragging.current = false;
    };

    window.addEventListener(
      "pointerup",
      stopDragging
    );

    return () => {
      window.removeEventListener(
        "pointerup",
        stopDragging
      );
    };
  }, []);

  const changeCase = (index) => {
    setActiveCase(index);
    setPosition(50);
  };

  return (
    <section
      className="results-section"
      id="results"
    >
      <div className="results-wrapper">

        {/* ================================
            LEFT CONTENT
        ================================= */}

        <div className="results-content">

          <div className="results-eyebrow">
            REAL RESULTS
            
          </div>

          <h2>
            The <em>Smile</em>
            <br />
            Makeover.
          </h2>

          <p className="results-description">
            Every smile tells a story. Our goal is to
            create results that look natural, feel
            comfortable, and give you the confidence
            to smile without hesitation.
          </p>

          <div className="results-info">

            <div className="results-info-card">

              <div className="results-icon">
                ✦
              </div>

              <div>
                <h3>
                  Preview Your Look
                </h3>

                <p>
                  See the difference modern
                  cosmetic dentistry can make
                  before committing to treatment.
                </p>
              </div>

            </div>

            <div className="results-info-card">

              <div className="results-icon">
                ◦
              </div>

              <div>
                <h3>
                  Polished Finish
                </h3>

                <p>
                  Carefully planned treatments
                  designed around your natural
                  facial features and smile.
                </p>
              </div>

            </div>

          </div>

        </div>


        {/* ================================
            RIGHT SHOWCASE
        ================================= */}

        <div className="results-showcase">

          {/* CASE HEADING */}

          <div className="showcase-heading">

            <div>

              <span className="case-number">
                {currentCase.number}
              </span>

              <h3>
                {currentCase.title}
              </h3>

            </div>

            <span className="case-category">
              {currentCase.category}
            </span>

          </div>


          {/* ================================
              BEFORE / AFTER SLIDER
          ================================= */}

          <div
            ref={sliderRef}
            className="before-after-slider"
            onPointerDown={handlePointerDown}
            onPointerMove={handlePointerMove}
            onPointerUp={handlePointerUp}
            onPointerCancel={handlePointerUp}
          >

            {/* =================================
                BEFORE IMAGE

                Composite image:
                TOP = BEFORE
                BOTTOM = AFTER

                We display only TOP half here.
            ================================== */}

            <img
              src={currentCase.image}
              alt={`${currentCase.title} before`}
              className="before-image"
              draggable="false"
              style={{
                width: "100%",
                height: "200%",
                top: "0",
                bottom: "auto",
                objectFit: "fill",
              }}
            />


            {/* =================================
                AFTER IMAGE

                Display only BOTTOM half.
            ================================== */}

            <div
              className="after-image-wrapper"
              style={{
                width: `${position}%`,
              }}
            >

              <img
                src={currentCase.image}
                alt={`${currentCase.title} after`}
                className="after-image"
                draggable="false"
                style={{
                  width: "100%",
                  height: "200%",
                  top: "auto",
                  bottom: "0",
                  objectFit: "fill",
                }}
              />

            </div>


            {/* BEFORE LABEL */}

            <span className="before-label">
              BEFORE
            </span>


            {/* AFTER LABEL */}

            <span className="after-label">
              AFTER
            </span>


            {/* SLIDER LINE */}

            <div
              className="slider-line"
              style={{
                left: `${position}%`,
              }}
            >

              <div className="slider-handle">
                <span>‹</span>
                <span>›</span>
              </div>

            </div>

          </div>


          {/* ================================
              SLIDER META
          ================================= */}

          <div className="slider-meta">

            <span className="drag-label">
              ↔ &nbsp; DRAG TO COMPARE
            </span>

            <div className="case-dots">

              {cases.map((item, index) => (
                <button
                  key={item.number}
                  type="button"
                  className={
                    index === activeCase
                      ? "active"
                      : ""
                  }
                  onClick={() =>
                    changeCase(index)
                  }
                  aria-label={`View ${item.title}`}
                />
              ))}

            </div>

          </div>


          {/* ================================
              EXPLORE CASES
          ================================= */}

          <div className="explore-label">
            EXPLORE CASES
          </div>


          <div className="case-tabs">

            {cases.map((item, index) => (

              <button
                key={item.number}
                type="button"
                className={`case-tab ${
                  index === activeCase
                    ? "active"
                    : ""
                }`}
                onClick={() =>
                  changeCase(index)
                }
              >

                <span className="tab-number">
                  {item.number}
                </span>

                <span className="tab-title">
                  {item.title}
                </span>

              </button>

            ))}

          </div>

        </div>

      </div>
    </section>
  );
}

export default Results;