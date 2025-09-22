import React, { useRef } from "react";
import InteractivePet from "./InteractivePet";
import "./Pets.css";
import interior from "../../images/interior.jpg";

const Pets = () => {
  const containerRef = useRef(null);

  return (
    // the logic is at interactivePets.jsx
    <div ref={containerRef} className="pets-container">
      {/* background */}
      <div className="pet-interior">
        <img src={interior} alt="Interior background" />
      </div>

      {/* original cat */}
      <InteractivePet
        containerRef={containerRef}
        initialPosition={{ x: 100, y: 0 }}
        spriteType="original"
      />

      {/* siamese cat */}
      <InteractivePet
        containerRef={containerRef}
        initialPosition={{ x: 200, y: 0 }}
        spriteType="siamese"
      />

      {/* floating interactive text */}
      <div className="interact-text">Interact with the cats! 😺</div>
    </div>
  );
};

export default Pets;
