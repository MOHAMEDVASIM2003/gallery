import React from "react";
import Forest from "../assets/Forest.png";
import Baby2 from "../assets/Baby2.png";

function Ontdek() {
  return (
    <div className="ontdek" id="ontdek">
      {/* Section 1: text left, image right */}
      <div className="ontdek-item ontdek-item--text-left">
        <div className="ontdek-text">
          <h2 className="ontdek-title">
            Discover the<br />World
          </h2>
          <p className="ontdek-desc">
            Lorem ipsum dolor sit amet, consectetuer adipiscing elit. Aenean
            commodo ligula eget dolor. Aenean massa. Cum sociis natoque
            penatibus et magnis dis parturient montes, nascetur ridiculus mus.
            Donec quam felis, ultricies nec, pellentesque eu, pretium quis,
            sem.
          </p>
          <button className="ontdek-btn">CONCAPPS</button>
        </div>
        <div className="ontdek-image">
          <img src={Forest} alt="Forest" />
        </div>
      </div>

      {/* Section 2: image left, text right */}
      <div className="ontdek-item ontdek-item--image-left">
        <div className="ontdek-image">
          <img src={Baby2} alt="Baby" />
        </div>
        <div className="ontdek-text">
          <h2 className="ontdek-title">
            Explore the<br />Future
          </h2>
          <p className="ontdek-desc">
            Lorem ipsum dolor sit amet, consectetuer adipiscing elit. Aenean
            commodo ligula eget dolor. Aenean massa. Cum sociis natoque
            penatibus et magnis dis parturient montes, nascetur ridiculus mus.
            Donec quam felis, ultricies nec, pellentesque eu, pretium quis,
            sem.
          </p>
          <button className="ontdek-btn">CONCAPPS</button>
        </div>
      </div>
    </div>
  );
}

export default Ontdek;
