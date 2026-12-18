import React, { useEffect, useRef } from "react";
import forum from "./forum.jpg";
import "./About.css";
import { event } from "../../content";

const About = () => {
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
    <div className="about-container">
      <h2 className="about-title" id="about-mobile-header">
        About the event
      </h2>
      <div className="marroon-divider" id="about-divider-mobile"></div>
      <div className="about-img-container">
        <img src={forum} alt="Forum" className="about-img" />
      </div>
      <div className="about-text-div">
        <h2 className="about-title fade-element" id="about-desktop-header">
          About the event
        </h2>
        <div className="marroon-divider fade-element" id="about-divider-desktop"></div>
        <p className="about-text fade-element">
          The Chicago Symposium on AI Alignment brings together researchers from UIUC, UChicago,
          other Midwest universities and industry for a research symposium at the University of Chicago ({event.dates}). Researchers submit work to one of four tracks, each reviewed by
          topic-matched reviewers and overseen by a meta-reviewer. Accepted work is presented in
          talks, posters and small-group sessions, with one-on-one meetings booked through the
          conference app.
        </p>
        <p className="about-text fade-element">
          The symposium is also a starting point. Promising projects from each track can receive
          funding, compute and research management through a seed fund overseen by UChicago XLab and
          AI Alignment @ Illinois, and ideas from every session are kept in an open archive.
        </p>
        <p className="about-text fade-element">
          This is the second Chicago Symposium. The first, the Chicago Symposium on Transformative
          AI, was held in March 2025 at the David Rubenstein Forum.
        </p>
      </div>
    </div>
  );
};

export default About;
