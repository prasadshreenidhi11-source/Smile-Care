import { Link } from "react-router-dom";
import React from "react";
import "./Hero.css";

function Hero() {
  return (
    <section className="dental-hero">

      {/* Background Dental Video */}
      <video
        className="dental-hero-video"
        autoPlay
        muted
        loop
        playsInline
        preload="auto"
      >
        <source src="/dental-hero.mp4" type="video/mp4" />
      </video>

      {/* Video Overlay */}
      <div className="dental-hero-overlay"></div>

      {/* Decorative Circles */}
      <div className="hero-circle hero-circle-one"></div>
      <div className="hero-circle hero-circle-two"></div>


      {/* ================= HEADER ================= */}
      <header className="dental-header">

        <div className="dental-logo">
          <span className="dental-logo-icon">♥</span>
          <span>dentia</span>
        </div>

        <nav className="dental-nav">
          <a href="#home" className="active">Home</a>
          <a href="#services">Services</a>
          <Link to="/dentists">Dentists</Link>
          <a href="#pages">Pages</a>
          <a href="#blog">Blog</a>
          <a href="#contact">Contact</a>
        </nav>

        <button className="dental-header-btn">
          Book Appointment
        
        </button>

        <button className="dental-mobile-menu">
          ☰
        </button>

      </header>


      {/* ================= HERO CONTENT ================= */}
      <div className="dental-hero-content">

        <div className="dental-eyebrow">
          <span></span>
          FAMILY DENTAL CARE
        </div>

        <h1>
          Elevating Smiles
          <br />
          with <span>Expert Care</span>
          <br />
          and a Gentle Touch
        </h1>

        <p className="dental-hero-description">
          Experience modern dentistry designed around your comfort,
          confidence and healthiest smile.
        </p>


        {/* Buttons */}
        <div className="dental-hero-actions">

          <button className="dental-primary-btn">
            Book Appointment
            
          </button>

          <button className="dental-story-btn">
            <span className="dental-play">
              ▶
            </span>
            Watch Our Story
          </button>

        </div>


       

      </div>


      
       
    </section>
  );
}

export default Hero;