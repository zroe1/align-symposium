import React, { useEffect, useRef } from "react";
import "./Speakers.css";
import { metaReviewers, organizers } from "../../content";

const PersonCard = ({ person }) => (
  <div className="speaker-card committee-card fade-element">
    <div className="speaker-info">
      <h3 className="speaker-name">{person.name}</h3>
      <p className="speaker-role">{person.role}</p>
      <p className="speaker-affiliation">{person.affiliation}</p>
    </div>
  </div>
);

const Speakers = () => {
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
    <div className="speakers-container">
      <h2 className="speakers-title fade-element">Meta-Review Committee</h2>
      <div className="speakers-divider-container fade-element">
        <div className="speakers-divider"></div>
      </div>
      <div className="speakers-grid">
        {metaReviewers.map((person) => (
          <PersonCard person={person} key={person.name} />
        ))}
      </div>
      <div className="speakers-note fade-element">
        <p>More committee members to be announced soon.</p>
      </div>

      <h2 className="speakers-title fade-element committee-subtitle">Organizers</h2>
      <div className="speakers-divider-container fade-element">
        <div className="speakers-divider"></div>
      </div>
      <div className="speakers-grid">
        {organizers.map((person) => (
          <PersonCard person={person} key={person.name} />
        ))}
      </div>
    </div>
  );
};

export default Speakers;
