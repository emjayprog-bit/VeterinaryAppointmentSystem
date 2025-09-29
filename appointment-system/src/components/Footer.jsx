import React from "react";
import "./Footer.css";
import Logo from "../assets/Dark.png"; // replace with real logo later

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer-main">

        {/* Left side: Logo only */}
        <div className="footer-left">
          <div className="logo-wrapper-footer">
            <img src={Logo} alt="User" className="logo-footer" />
          </div>
        </div>

        {/* Center: Title + Schedule */}
        <div className="footer-center">
          <h2 className="footer-title">
            FUR-EVER CARE <br /> VETERINARY SERVICES
          </h2>

          <h3 className="footer-subtitle">SCHEDULE</h3>
          <div className="schedule-box">
            <div className="schedule-icon">🕒</div>
            <div className="schedule-text">
              <p>Mon-Fri: 8:00 AM – 8:00 PM</p>
              <p>Sat-Sun: 9:00 AM – 6:00 PM</p>
              <p className="emergency">Emergency: 24/7</p>
            </div>
          </div>
        </div>

        {/* Right side: Contact Info (unchanged) */}
        <div className="footer-right">
          <h3 className="footer-subtitle">CONTACT INFORMATION</h3>
          <div className="contact-card">
            📍 123 Pet Care Avenue<br />Veterinary District, VC 12345
          </div>
          <div className="contact-card">📞 (555) 123-PETS</div>
          <div className="contact-card">✉️ furevercare@gmail.com</div>
          <div className="contact-card">💼 CAREERS</div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="footer-bottom">
        <div className="footer-bottom-left">🐾 All rights reserved (2025)</div>
        <div className="footer-bottom-right">Privacy Policy 🐾</div>
      </div>
    </footer>
  );
}
