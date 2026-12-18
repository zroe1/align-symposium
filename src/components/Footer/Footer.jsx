import React from "react";
import "./Footer.css";
import { event, contacts } from "../../content";

const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer-content">
        <div className="footer-section">
          <h3>{event.name}</h3>
          <p>{event.dates}</p>
          <p>{event.venue}</p>
        </div>
        <div className="footer-section">
          <h3>Contact Us</h3>
          {contacts.map((c) => (
            <p key={c}>{c}</p>
          ))}
        </div>
      </div>
      <div className="footer-bottom">
        <p>&copy; 2026 Chicago Symposium on AI Alignment. All rights reserved.</p>
      </div>
    </footer>
  );
};

export default Footer;
