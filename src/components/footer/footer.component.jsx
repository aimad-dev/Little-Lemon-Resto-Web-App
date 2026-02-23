import React from "react";
import { Link } from "react-router-dom";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faSquareFacebook,
  faInstagramSquare,
  faYoutubeSquare,
  faSquareXTwitter,
} from "@fortawesome/free-brands-svg-icons";

import LogoWhite from "../../assets/images/little-lemon-logo-white.png";
import { schedule } from "../../data/schedule";

import "./footer.style.css";

const Footer = () => {
  return (
    <footer>
      <div className="grid-wrapper">
        <div id="grid">
          <div className="footer-logo-socials">
            <Link to="/">
              <img
                className="logo-footer"
                src={LogoWhite}
                alt="Little Lemon Logo"
              />
            </Link>
            <p>
              Experience authentic Mediterranean cuisine in a warm, inviting atmosphere
              where tradition meets culinary excellence.
            </p>
            <div className="socials">
              <Link to="https://www.facebook.com/" target="_blank">
                <FontAwesomeIcon icon={faSquareFacebook} />
              </Link>
              <Link to="https://www.instagram.com/" target="_blank">
                <FontAwesomeIcon icon={faInstagramSquare} />
              </Link>
              <Link to="https://twitter.com/" target="_blank">
                <FontAwesomeIcon icon={faSquareXTwitter} />
              </Link>
              <Link to="https://www.youtube.com/" target="_blank">
                <FontAwesomeIcon icon={faYoutubeSquare} />
              </Link>
            </div>
          </div>
          <div className="footer-navigation">
            <h4>Navigation</h4>
            <ul>
              <li>
                <Link to="/">Home</Link>
              </li>
              <li>
                <Link to="/about">About</Link>
              </li>
              <li>
                <Link to="/menu">Menu</Link>
              </li>
              <li>
                <Link to="/booking">Reservations</Link>
              </li>
              <li>
                <Link to="/order">Order Online</Link>
              </li>
            </ul>
          </div>
          <div className="footer-schedule">
            <h4>Hours</h4>
            {schedule.map((scheduleItem) => (
              <div key={scheduleItem.id} className="schedule-pair">
                <span>{scheduleItem.days}</span>
                <span>{scheduleItem.hours}</span>
              </div>
            ))}
          </div>
          <div className="footer-address">
            <address>
              <h4>Address</h4>
              <p>1845 E. Riverside Dr., Austin, TX 78741</p>
              <p>(512) 555-0198</p>
              <p>hello@littlelemon.com</p>
            </address>
          </div>
        </div>
      </div>

      <hr />
      <div className="footer-rpl-copy">
        <span>&copy; 2026 Little Lemon. All rights reserved.</span>
        <span className="devider-copyright">|</span>
        <span>Made with ❤️ by Aimad</span>
      </div>
    </footer>
  );
};

export default Footer;
