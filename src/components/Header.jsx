import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import "./Header.css";

function Header() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 80);
    };

    handleScroll();

    window.addEventListener("scroll", handleScroll, { passive: true });

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  return (
    <header className={`dental-header ${scrolled ? "is-scrolled" : ""}`}>
      <Link to="/" className="dental-logo">
        DENTIA<span>●</span>
      </Link>

      <nav className="dental-nav">
        <Link to="/">Home</Link>
        <Link to="/#services">Services</Link>
        <Link to="/#pages">Pages</Link>
        <Link to="/#blog">Blog</Link>
        <Link to="/#contact">Contact</Link>
      </nav>

      <Link to="/#contact" className="dental-header-btn">
        Book Appointment
      </Link>
    </header>
  );
}

export default Header;