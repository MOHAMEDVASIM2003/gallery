import React from "react";
import insta_icon from "../assets/insta_icon.png";
import twitterimg from "../assets/twitterimg.png";
import pinterest_Icon from "../assets/Pinterest_Icon.png";
import fb_icon from "../assets/fb_icon.png";

function Footer() {
  return (
    <footer className="footer">
      <div className="footer-inner">
        <div className="footer-col">
          <h3 className="footer-heading">Address</h3>
          <ul className="footer-list">
            <li>Visit address</li>
            <li>Veemarktkade 8</li>
            <li>5222AE 's-Hertogenbosch</li>
          </ul>
        </div>

        <div className="footer-col">
          <h3 className="footer-heading">Contact</h3>
          <ul className="footer-list">
            <li>Phone +31 (0)73 820 0231</li>
            <li>Fax +31 (0)73 820 2032</li>
            <li>info@concapps.nl</li>
          </ul>
        </div>

        <div className="footer-col">
          <h3 className="footer-heading">About Us</h3>
          <p className="footer-desc">
            Lorem ipsum dolor sit amet, consectetuer adipiscing elit. Aenean
            commodo ligula eget dolor. Aenean massa. Cum sociis natoque
            penatibus et magnis dis parturient montes.
          </p>
        </div>
      </div>

      <div className="footer-bottom">
        <div className="footer-social">
          <a href="/" onClick={(e) => e.preventDefault()}><img src={fb_icon} alt="Facebook" /></a>
          <a href="/" onClick={(e) => e.preventDefault()}><img src={twitterimg} alt="Twitter" /></a>
          <a href="/" onClick={(e) => e.preventDefault()}><img src={pinterest_Icon} alt="Pinterest" /></a>
          <a href="/" onClick={(e) => e.preventDefault()}><img src={insta_icon} alt="Instagram" /></a>
        </div>
        <p className="footer-copy">© 2024 Concapps. All rights reserved.</p>
      </div>
    </footer>
  );
}

export default Footer;
