import React from "react";
import Baby from "../assets/baby.png";

function Image() {
  return (
    <div className="hero-section" id="home">
      <img src={Baby} alt="baby-image" className="hero-img" />
    </div>
  );
}

export default Image;
