import React, { useState } from "react";
import me from "../../images/me.jpeg";
import em from "../../images/em.jpg";
import "./LandingPage.css";
import ImageCarousel from "../ImageCarousel/ImageCarousel";
import ShinyText from "../reactbits/ShinyText/ShinyText";
import Prism from "../reactbits/Prism/Prism";
import InteractivePet from "../Pets/InteractivePet";
import Pets from "../Pets/Pets";
const LandingPage = () => {
  return (
    <div className="landing-container" id="top">
      {/* the pets component is where the logic for the pets are at */}
      <Pets />

      <div className="metadata">
        <img src={me} alt="Profile" className="round-image" />
        <h1>John Khristoferson Ortañez</h1>
        <p>Student at Universidad De Manila BSIT Department</p>
      </div>

      {/* prism as fixed background */}
      <div className="prism-background">
        <Prism
          animationType="3drotate"
          timeScale={0.2}
          height={3.5}
          baseWidth={5.5}
          scale={3.6}
          hueShift={0}
          colorFrequency={0}
          noise={0.1}
          glow={0.3}
        />
      </div>
    </div>
  );
};

export default LandingPage;
