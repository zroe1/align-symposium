import React, { useEffect, useRef } from "react";
import "./HowWeAreDifferent.css";
import { tracks } from "../../content";

const HowWeAreDifferent = () => {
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
    <div className="how-we-are-different-container">
      <h2 className="how-we-are-different-title">Research Tracks</h2>
      <div className="divider-container">
        <div className="marroon-divider"></div>
      </div>
      <ol>
        {tracks.map((track) => (
          <li className="fade-element" key={track.name}>
            <b>{track.name}:</b> {track.description}
          </li>
        ))}
      </ol>
    </div>
  );
};

export default HowWeAreDifferent;
