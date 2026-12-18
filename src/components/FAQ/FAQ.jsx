import React, { useState } from "react";
import "./FAQ.css";

const FAQItem = ({ question, answer }) => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="faq-item">
      <button className="faq-question" onClick={() => setIsOpen(!isOpen)}>
        <span>{question}</span>
        <span className="faq-icon">{isOpen ? "▲" : "▼"}</span>
      </button>
      {isOpen && <div className="faq-answer">{answer}</div>}
    </div>
  );
};

const FAQ = () => {
  const faqData = [
    {
      question: "Who can attend the Chicago Symposium on AI Alignment?",
      answer:
        "The symposium is for researchers working on AI alignment, from students to faculty and industry researchers. Most attendees will come from UIUC, UChicago and other Midwest universities, alongside speakers, reviewers, funders and industry researchers.",
    },
    {
      question: "How do I submit my work?",
      answer:
        "The call for submissions opens on December 21. Submissions go to one of four tracks: Scalable Oversight & Robustness, Interpretability & Learning Dynamics, Value Alignment & Agent Foundations, or the Open Track. Each is reviewed by topic-matched reviewers under a meta-reviewer. Details will be posted on this site.",
    },
    {
      question: "What happens after the symposium?",
      answer:
        "Promising projects from each track can receive funding, compute and research management through a seed fund overseen by UChicago XLab and AI Alignment @ Illinois. Ideas from the symposium are also kept in an open archive.",
    },
    {
      question: "How is this different from the 2025 symposium?",
      answer:
        "The 2025 Chicago Symposium on Transformative AI brought together about 50 undergraduates, professionals and speakers. Attendees asked for more technical depth, joint project work and one-on-one time, so this edition adds reviewed research submissions, structured and self-proposed sessions, app-booked one-on-ones, and support for continuing projects afterward.",
    },
  ];

  return (
    <div className="faq-container">
      <h2 className="faq-title">Frequently Asked Questions</h2>
      <div className="faq-divider-container">
        <div className="faq-divider"></div>
      </div>
      <div className="faq-list">
        {faqData.map((faq, index) => (
          <FAQItem key={index} question={faq.question} answer={faq.answer} />
        ))}
      </div>
    </div>
  );
};

export default FAQ;
