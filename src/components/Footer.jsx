import React from "react";
import "./Footer.css";

function Footer() {
  return (
    <footer className="site-footer">

      {/* =====================================
          FINAL CTA
      ===================================== */}

      <div className="footer-cta">

        <div className="footer-cta-glow"></div>

        <div className="footer-cta-content">

          <span className="footer-eyebrow">
            YOUR SMILE STARTS HERE
          </span>

          <h2>
            Your smile
            <br />
            deserves the <em>best.</em>
          </h2>

          <p>
            Take the first step towards a healthier,
            brighter and more confident smile.
          </p>

          <a
            href="#appointment"
            className="footer-appointment"
          >
            <span>Book an Appointment</span>
            <span className="footer-button-arrow">↗</span>
          </a>

        </div>

        <div className="footer-cta-mark">
          ✦
        </div>

      </div>


      {/* =====================================
          FOOTER MAIN
      ===================================== */}

      <div className="footer-main">

        {/* BRAND */}

        <div className="footer-brand">

          <div className="footer-logo">
            DENTIA
            <span>✦</span>
          </div>

          <p>
            Modern dentistry.
            <br />
            Genuine care.
            <br />
            Confident smiles.
          </p>

          <div className="footer-rating">
            <span>★★★★★</span>
            <small>Trusted by our patients</small>
          </div>

        </div>


        {/* NAVIGATION */}

        <div className="footer-column">

          <h4>EXPLORE</h4>

          <a href="#home">Home</a>
          <a href="#about">About Us</a>
          <a href="#services">Services</a>
          <a href="#results">Our Results</a>
          <a href="#reviews">Reviews</a>
          <a href="#blog">Blog</a>

        </div>


        {/* SERVICES */}

        <div className="footer-column">

          <h4>SERVICES</h4>

          <a href="#services">General Dentistry</a>
          <a href="#services">Cosmetic Dentistry</a>
          <a href="#services">Teeth Whitening</a>
          <a href="#services">Dental Implants</a>
          <a href="#services">Orthodontics</a>
          <a href="#services">Emergency Care</a>

        </div>


        {/* CONTACT */}

        <div className="footer-column footer-contact">

          <h4>CONTACT</h4>

          <a href="tel:+1234567890">
            +1 234 567 890
          </a>

          <a href="mailto:hello@dentia.com">
            hello@dentia.com
          </a>

          <p>
            123 Smile Avenue,
            <br />
            New York, NY 10001
          </p>

          <div className="footer-hours">

            <strong>OPENING HOURS</strong>

            <span>
              Mon – Fri&nbsp;&nbsp; 08:00 – 18:00
            </span>

            <span>
              Sat&nbsp;&nbsp; 09:00 – 14:00
            </span>

          </div>

        </div>

      </div>


      {/* =====================================
          BOTTOM BAR
      ===================================== */}

      <div className="footer-bottom">

        <span>
          © 2026 DENTIA. All rights reserved.
        </span>

        <div className="footer-bottom-links">

          <a href="#privacy">
            Privacy Policy
          </a>

          <a href="#terms">
            Terms & Conditions
          </a>

        </div>

        <div className="footer-socials">

          <a href="#instagram" aria-label="Instagram">
            IG
          </a>

          <a href="#facebook" aria-label="Facebook">
            FB
          </a>

          <a href="#linkedin" aria-label="LinkedIn">
            IN
          </a>

        </div>

      </div>

    </footer>
  );
}

export default Footer;