import React, { useEffect, useRef } from "react";
import "./Sponsors.css";
import uchicago from "./uchicago.png";
import { hosts, partners } from "../../content";

const Sponsors = () => {
  const observerRef = useRef(null);

  useEffect(() => {
    observerRef.current = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("fade-in");
          } else {
            entry.target.classList.remove("fade-in");
          }
        });
      },
      { threshold: 0.1 }
    );

    const elements = document.querySelectorAll(".fade-element");
    elements.forEach((el) => {
      observerRef.current.observe(el);
    });

    return () => {
      if (observerRef.current) {
        observerRef.current.disconnect();
      }
    };
  }, []);

  return (
    <div className="sponsors-container">
      <h2 className="sponsors-title fade-element">Hosted By</h2>
      <div className="sponsors-divider-container fade-element">
        <div className="sponsors-divider"></div>
      </div>
      <div className="sponsors-logos">
        <div key={"x-lab"} className="sponsor-logo fade-element" id="x-lab-logo">
          <img src={uchicago} alt={`x-lab logo`} />
        </div>
      </div>
      <div className="sponsors-thanks fade-element">
        {hosts.map((host) => (
          <p key={host.name}>
            <a href={host.url}>{host.name}</a>
          </p>
        ))}
        <h3>In partnership with</h3>
        {partners.map((partner) => (
          <p key={partner.name}>
            <a href={partner.url}>{partner.name}</a>
          </p>
        ))}
        <p>
          We are grateful to Open Philanthropy and Effective Ventures for supporting the 2025
          symposium, and to Matt Reardon (80,000 Hours) and Tzu Kit Chan (SAIA) for their mentoring.
        </p>
      </div>
    </div>
  );
};

export default Sponsors;
