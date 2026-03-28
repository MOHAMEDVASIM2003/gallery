import React from "react";
import img1 from "../assets/img1.png";
import img2 from "../assets/img2.png";
import img3 from "../assets/img3.png";
import img4 from "../assets/img4.png";
import img5 from "../assets/img5.png";
import img6 from "../assets/img6.png";

const images = [
  { src: img1, label: "Nature",    desc: "Peace & wonder",            cls: "gallery-img--tall-left" },
  { src: img2, label: "Growth",    desc: "Every day a new beginning", cls: "gallery-img--small" },
  { src: img3, label: "Life",      desc: "The beauty around you",     cls: "gallery-img--small" },
  { src: img4, label: "Adventure", desc: "Discover the world",        cls: "gallery-img--small" },
  { src: img5, label: "Freedom",   desc: "Your own path",             cls: "gallery-img--small" },
  { src: img6, label: "Future",    desc: "Building for tomorrow",     cls: "gallery-img--tall-right" },
];

function Concapps() {
  return (
    <section className="gallery-section" id="concapps">
      {/* Section header */}
      <div className="gallery-header">
        <span className="gallery-tag">Portfolio</span>
        <h2 className="gallery-title">Our Projects</h2>
        <p className="gallery-subtitle">
          A glimpse of the moments that inspire us — nature, growth, and life
          itself.
        </p>
      </div>

      {/* Grid */}
      <div className="gallery-grid">
        {images.map((item, i) => (
          <div key={i} className={`gallery-card ${item.cls}`}>
            <img src={item.src} alt={item.label} className="gallery-img" />
            <div className="gallery-overlay">
              <span className="gallery-overlay-label">{item.label}</span>
              <span className="gallery-overlay-desc">{item.desc}</span>
            </div>
          </div>
        ))}
      </div>

      {/* Footer CTA */}
      <div className="gallery-footer">
        <button className="gallery-cta-btn">View All</button>
      </div>
    </section>
  );
}

export default Concapps;
