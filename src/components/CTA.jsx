import React, { useState } from "react";
import "./CTA.css";

function CTA() {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <section className="cta-section" id="contact">

      <div className="cta-bg-grid"></div>

      <div className="cta-orb cta-orb-one"></div>
      <div className="cta-orb cta-orb-two"></div>

      <div className="cta-wrapper">

        {/* LEFT SIDE */}
        <div className="cta-left">

          <div className="cta-eyebrow">
            <span></span>
            YOUR SMILE STARTS HERE
          </div>

          <h2>
            Ready to feel
            <br />
            <em>good</em> about your
            <br />
            smile?
          </h2>

          <p className="cta-description">
            Whether you need a routine check-up, a complete smile
            transformation, or simply want to talk to a dentist —
            we're here to make your next visit comfortable and easy.
          </p>

          <div className="cta-benefits">

            <div className="cta-benefit">
              <div className="cta-benefit-icon">✓</div>

              <div>
                <h4>Gentle & Comfortable</h4>
                <p>Care designed around you</p>
              </div>
            </div>

            <div className="cta-benefit">
              <div className="cta-benefit-icon">✦</div>

              <div>
                <h4>Personalized Treatment</h4>
                <p>A plan made for your smile</p>
              </div>
            </div>

            <div className="cta-benefit">
              <div className="cta-benefit-icon">♥</div>

              <div>
                <h4>Patient First</h4>
                <p>Because your comfort matters</p>
              </div>
            </div>

          </div>

          <div className="cta-phone">
            Prefer to talk directly?
            <strong>+91 12345 67890</strong>
          </div>

        </div>


        {/* RIGHT SIDE */}
        <div className="cta-form-card">

          <div className="cta-form-glow"></div>

          {!submitted ? (
            <>
              <p className="cta-form-eyebrow">
                BOOK A VISIT
              </p>

              <h3>
                Let's plan your
                <br />
                <em>perfect smile.</em>
              </h3>

              <form
                className="cta-form"
                onSubmit={handleSubmit}
              >

                <div className="cta-field">
                  <label>Your name</label>

                  <input
                    type="text"
                    placeholder="John Doe"
                    required
                  />
                </div>

                <div className="cta-field">
                  <label>Phone number</label>

                  <input
                    type="tel"
                    placeholder="+91 98765 43210"
                    required
                  />
                </div>

                <div className="cta-field cta-full">
                  <label>Email address</label>

                  <input
                    type="email"
                    placeholder="you@example.com"
                    required
                  />
                </div>

                <div className="cta-field">
                  <label>What do you need?</label>

                  <select required defaultValue="">
                    <option value="" disabled>
                      Select treatment
                    </option>

                    <option>General Dentistry</option>
                    <option>Cosmetic Dentistry</option>
                    <option>Teeth Whitening</option>
                    <option>Dental Implants</option>
                    <option>Orthodontics</option>
                    <option>Emergency Care</option>
                  </select>
                </div>

                <div className="cta-field">
                  <label>Preferred date</label>

                  <input
                    type="date"
                    required
                  />
                </div>

                <div className="cta-field cta-full">
                  <label>
                    Anything you'd like us to know?
                  </label>

                  <textarea
                    rows="4"
                    placeholder="Tell us briefly about your concern..."
                  ></textarea>
                </div>

                <button
                  type="submit"
                  className="cta-submit"
                >
                  <span>Request Appointment</span>
                  <b>→</b>
                </button>

              </form>

              <p className="cta-privacy">
                Your information is kept private and will only be used
                to contact you about your appointment.
              </p>
            </>
          ) : (
            <div className="cta-success">

              <div className="cta-success-icon">
                ✓
              </div>

              <p className="cta-form-eyebrow">
                THANK YOU
              </p>

              <h3>
                Your smile
                <br />
                <em>starts here.</em>
              </h3>

              <p>
                We've received your appointment request.
                Our team will get in touch with you shortly.
              </p>

              <button
                className="cta-again"
                onClick={() => setSubmitted(false)}
              >
                Send another request
              </button>

            </div>
          )}

        </div>

      </div>


      <div className="cta-bottom-line">
        <span>MODERN DENTISTRY</span>
        <i></i>
        <span>PERSONALIZED CARE</span>
        <i></i>
        <span>CONFIDENT SMILES</span>
      </div>

    </section>
  );
}

export default CTA;