import { useState } from "react";
import "./App.css";
import forum from "./assets/forum.jpg";
import TrackArt from "./TrackArt";
import {
  event,
  notes,
  mission,
  tracksIntro,
  tracks,
  routes,
  review,
  dates,
  program,
  afterEvent,
  metaReviewers,
  organizers,
  hosts,
  partners,
  firstEdition,
  faq,
  contacts,
  interestEmail,
} from "./content";

// The interest form once there is one; until then, an email with the same questions.
const interestUrl =
  event.interestFormUrl ||
  `mailto:${contacts[0]}?cc=${contacts.slice(1).join(",")}&subject=${encodeURIComponent(
    interestEmail.subject
  )}&body=${encodeURIComponent(interestEmail.lines.join("\r\n\r\n"))}`;

const navLinks = [
  ["About", "about"],
  ["Tracks", "tracks"],
  ["Submit", "submit"],
  ["People", "people"],
  ["Program", "program"],
  ["FAQ", "faq"],
];

const Section = ({ id, eyebrow, title, tone = "light", children }) => (
  <section id={id} className={`section section-${tone}`}>
    <div className="container">
      {eyebrow && <p className="eyebrow">{eyebrow}</p>}
      {title && <h2 className="section-title">{title}</h2>}
      {children}
    </div>
  </section>
);

const Nav = () => {
  const [open, setOpen] = useState(false);
  return (
    <nav className="nav">
      <div className="container nav-inner">
        <a href="#top" className="nav-brand">
          Chicago Symposium on AI Alignment
        </a>
        <button
          className="nav-toggle"
          aria-label="Toggle navigation"
          aria-expanded={open}
          onClick={() => setOpen(!open)}>
          <span />
          <span />
          <span />
        </button>
        <ul className={`nav-links ${open ? "nav-links-open" : ""}`}>
          {navLinks.map(([label, id]) => (
            <li key={id}>
              <a href={`#${id}`} onClick={() => setOpen(false)}>
                {label}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </nav>
  );
};

// The star after a fact in the header. It leads to that fact's disclaimer in the footer.
const NoteStar = ({ id }) =>
  notes[id] ? (
    <a className="note-star" href={`#note-${id}`} aria-label={`${notes[id].label} disclaimer`}>
      *
    </a>
  ) : null;

const Hero = () => (
  <header id="top" className="hero">
    <div className="container">
      <p className="hero-edition">{event.edition}</p>
      <h1 className="hero-title">{event.name}</h1>
      <p className="hero-summary">{event.summary}</p>
      <ul className="hero-meta">
        {["when", "where", "who"].map((id) => (
          <li key={id}>
            {event[id]}
            <NoteStar id={id} />
          </li>
        ))}
      </ul>
      <div className="hero-actions">
        <a className="button button-primary" href={event.submissionsUrl || interestUrl}>
          {event.submissionsUrl ? "Submit your research" : "Register interest"}
        </a>
        <a className="button button-ghost" href={event.submissionsUrl ? interestUrl : "#submit"}>
          {event.submissionsUrl ? "Register interest" : "How to submit"}
        </a>
        {event.manifundUrl && (
          <a className="button button-ghost" href={event.manifundUrl}>
            Support us on Manifund
          </a>
        )}
      </div>
      {!event.submissionsUrl && <p className="hero-note">{event.submissionsNote}</p>}
    </div>
  </header>
);

const About = () => (
  <Section id="about" eyebrow="Why this symposium" title="Creating a hub for alignment research">
    <div className="about-grid">
      <div className="prose">
        {mission.map((p, i) => (
          <p key={i}>{p}</p>
        ))}
      </div>
      <figure className="about-figure">
        <img
          src={forum}
          alt="The David Rubenstein Forum at sunset, with Rockefeller Chapel and the downtown Chicago skyline behind it"
        />
        <figcaption>The David Rubenstein Forum, home of the first symposium in 2025. Photo: Brett Beyer.</figcaption>
      </figure>
    </div>
  </Section>
);

const Tracks = () => (
  <Section id="tracks" tone="tint" eyebrow="Research scope" title="Tracks">
    <p className="lede">{tracksIntro}</p>
    <div className="track-grid">
      {tracks.map((track, i) => (
        <article key={track.name} className="card track-card">
          <TrackArt kind={track.art} />
          <div className="track-body">
            <p className="track-number">{i < 3 ? `Track ${i + 1}` : "Plus"}</p>
            <h3>{track.name}</h3>
            <p>{track.description}</p>
            {track.topics.length > 0 && (
              <ul className="track-topics" aria-label={`${track.name} topics`}>
                {track.topics.map((t) => (
                  <li key={t}>{t}</li>
                ))}
              </ul>
            )}
          </div>
        </article>
      ))}
    </div>
  </Section>
);

const Submit = () => (
  <Section id="submit" eyebrow="Call for submissions" title="Three ways to take part">
    <div className="route-grid">
      {routes.map((route, i) => (
        <article key={route.name} className="card route-card">
          <p className="route-number">Route {i + 1}</p>
          <h3>{route.name}</h3>
          <p className="route-who">{route.who}</p>
          <p>{route.description}</p>
        </article>
      ))}
    </div>
    <div className="submit-lower">
      <div>
        <h3 className="subhead">{review.title}</h3>
        <p>{review.intro}</p>
        <ul className="bullets">
          <li>
            {review.papers.text}{" "}
            <a className="text-link" href={review.papers.url}>
              {review.papers.linkText}
            </a>
            .
          </li>
          {review.notes.map((n) => (
            <li key={n}>{n}</li>
          ))}
        </ul>
        {event.submissionsUrl ? (
          <a className="button button-primary" href={event.submissionsUrl}>
            Submit your research
          </a>
        ) : (
          <div className="submit-actions">
            <p className="callout">{event.submissionsNote}</p>
            <a className="button button-primary" href={interestUrl}>
              Register interest
            </a>
          </div>
        )}
      </div>
      <div>
        <h3 className="subhead">Key dates (tentative)</h3>
        <ol className="timeline">
          {dates.map((d) => (
            <li key={d.label}>
              <span className="timeline-date">{d.date}</span>
              <span>{d.label}</span>
            </li>
          ))}
        </ol>
      </div>
    </div>
  </Section>
);

const Program = () => (
  <Section id="program" tone="dark" eyebrow="Three days" title="Program">
    <p className="lede">{program.intro}</p>
    <div className="day-grid">
      {program.days.map((d) => (
        <article key={d.day} className="day-card">
          <h3>{d.day}</h3>
          <ul>
            {d.items.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </article>
      ))}
    </div>
    <p className="fine-print">Program is tentative and will be updated as speakers are confirmed.</p>
  </Section>
);

const AfterEvent = () => (
  <Section tone="tint" eyebrow="Beyond the weekend" title="From ideas to funded research">
    <div className="after-grid">
      {afterEvent.map((item) => (
        <article key={item.name} className="after-item">
          <h3>{item.name}</h3>
          <p>{item.description}</p>
        </article>
      ))}
    </div>
  </Section>
);

const PersonGrid = ({ people }) => (
  <div className="person-grid">
    {people.map((p) => (
      <div key={p.name} className="person">
        <p className="person-name">{p.name}</p>
        <p className="person-role">{p.role}</p>
        {p.affiliation && <p className="person-affiliation">{p.affiliation}</p>}
      </div>
    ))}
  </div>
);

const People = () => (
  <Section id="people" tone="tint" eyebrow="Who's involved" title="People">
    <h3 className="subhead">Meta-review committee</h3>
    <PersonGrid people={metaReviewers} />
    <p className="fine-print">More committee members will be announced soon.</p>
    <h3 className="subhead">Organizers</h3>
    <PersonGrid people={organizers} />
    <div className="org-grid">
      <div>
        <h3 className="subhead">Hosted by</h3>
        <ul className="org-list">
          {hosts.map((h) => (
            <li key={h.name}>
              <a href={h.url}>{h.name}</a>
              <span>{h.role}</span>
            </li>
          ))}
        </ul>
      </div>
      <div>
        <h3 className="subhead">In partnership with</h3>
        <ul className="org-list">
          {partners.map((p) => (
            <li key={p.name}>
              <a href={p.url}>{p.name}</a>
              <span>{p.role}</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  </Section>
);

const FirstEdition = () => (
  <Section eyebrow="Building on 2025" title="The first Chicago Symposium">
    <div className="first-grid">
      <div className="prose">
        <p>{firstEdition.summary}</p>
        <p>{firstEdition.changes}</p>
        <p>
          <a className="text-link" href={firstEdition.archiveUrl}>
            {firstEdition.archiveLabel} <span aria-hidden="true">→</span>
          </a>
        </p>
      </div>
      <blockquote className="quote">
        <p>“{firstEdition.quote}”</p>
        <cite>{firstEdition.quoteSource}</cite>
      </blockquote>
    </div>
  </Section>
);

const FAQItem = ({ q, a, link }) => {
  const [open, setOpen] = useState(false);
  return (
    <div className="faq-item">
      <button className="faq-q" aria-expanded={open} onClick={() => setOpen(!open)}>
        <span>{q}</span>
        <span className="faq-icon" aria-hidden="true">
          {open ? "−" : "+"}
        </span>
      </button>
      {open && (
        <p className="faq-a">
          {a}
          {link && (
            <>
              {" "}
              <a className="text-link" href={link.url}>
                {link.text}
              </a>
              .
            </>
          )}
        </p>
      )}
    </div>
  );
};

const FAQ = () => (
  <Section id="faq" tone="tint" eyebrow="Questions" title="FAQ">
    <div className="faq-list">
      {faq.map((f) => (
        <FAQItem key={f.q} {...f} />
      ))}
    </div>
  </Section>
);

const Footer = () => (
  <footer className="footer">
    <div className="container footer-grid">
      <div>
        <p className="footer-title">{event.name}</p>
        <p>{event.when}</p>
        <p>{event.where}</p>
      </div>
      <div>
        <p className="footer-title">Contact</p>
        {contacts.map((c) => (
          <p key={c}>
            <a href={`mailto:${c}`}>{c}</a>
          </p>
        ))}
      </div>
      <div>
        <p className="footer-title">More</p>
        <p>
          <a href={firstEdition.archiveUrl}>{firstEdition.archiveFooterLabel}</a>
        </p>
        {event.manifundUrl && (
          <p>
            <a href={event.manifundUrl}>Manifund</a>
          </p>
        )}
        {event.lessWrongUrl && (
          <p>
            <a href={event.lessWrongUrl}>LessWrong announcement</a>
          </p>
        )}
      </div>
    </div>
    <div className="container footer-grid footer-notes">
      {Object.entries(notes).map(([id, note]) => (
        <div key={id} id={`note-${id}`} className="footer-note">
          <p className="footer-title">* {note.label}</p>
          <p>{note.text}</p>
        </div>
      ))}
    </div>
    <div className="container footer-bottom">
      <p>&copy; 2026 Chicago Symposium on AI Alignment</p>
      <p>
        <a href="#top">Back to top</a>
      </p>
    </div>
  </footer>
);

function App() {
  return (
    <>
      {event.statusLabel && <p className="status-bar">{event.statusLabel}</p>}
      <Nav />
      <Hero />
      <main>
        <About />
        <Tracks />
        <Submit />
        <People />
        <Program />
        <AfterEvent />
        <FirstEdition />
        <FAQ />
      </main>
      <Footer />
    </>
  );
}

export default App;
