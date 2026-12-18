import React, { useEffect, useRef } from "react";
import "./Register.css";
import { event } from "../../content";

const Register = () => {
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
    <div className="registration-container">
      <h2 className="registration-title">Get Involved</h2>
      <div className="registration-divider-container">
        <div className="registration-divider"></div>
      </div>
      <div className="registration-content">
        <p className="fade-element" style={{ fontSize: "18px" }}>
          {event.submissionsUrl
            ? "Submissions are open. Share your alignment research with the symposium."
            : `${event.submissionsLabel}. Check back here for submission details.`}
        </p>
        {event.submissionsUrl && (
          <a href={event.submissionsUrl} className="interest-button fade-element">
            Submit your work
          </a>
        )}
        {event.manifundUrl && (
          <p className="fade-element" style={{ fontSize: "18px" }}>
            Want to help make this happen?{" "}
            <a href={event.manifundUrl}>Support the symposium on Manifund</a>.
          </p>
        )}
        {event.lessWrongUrl && (
          <p className="fade-element" style={{ fontSize: "18px" }}>
            Read more in our <a href={event.lessWrongUrl}>LessWrong announcement</a>.
          </p>
        )}
      </div>
    </div>
  );
};

export default Register;
