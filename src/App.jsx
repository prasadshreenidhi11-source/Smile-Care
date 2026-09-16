import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";

import Header from "./components/Header";
import Hero from "./components/Hero";
import Services from "./components/Services";
import Marquee from "./components/Marquee";
import Blog from "./components/Blog";
import Results from "./components/Results";
import About from "./components/About";
import MissionVision from "./components/MissionVision";
import Reviews from "./components/Reviews";
import CTA from "./components/CTA";
import Footer from "./components/Footer";


import "./App.css";


function Home() {
  return (
    <>
    <Header/>
      <Hero />
      <About />
      <Services />
      <Marquee/>
      <Blog />
      <Results />
      <MissionVision />
      <Reviews />
      <CTA />
      <Footer />
    </>
  );
}


function App() {
  return (
    <BrowserRouter>

      <Routes>

        {/* HOME PAGE */}
        <Route path="/" element={<Home />} />

     

      </Routes>

    </BrowserRouter>
  );
}


export default App;