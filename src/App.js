import { useEffect, useId, useState } from "react";
import "./App.css";
import forum from "./assets/forum.jpg";
import TowerMenu from "./TowerMenu";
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

const Section = ({ id, label, title, tone = "light", children }) => (
  <section id={id} className={`section section-${tone}`}>
    <div className="container">
      <div className="section-head">
        <h2 className="section-title">{title}</h2>
        {label && <p className="section-label">{label}</p>}
      </div>
      {children}
    </div>
  </section>
);

// The bar stays out of sight while the page is at the top, so the banner opens on its own. It slides down
// once scrolling starts, and whenever a link in it takes the keyboard focus.
const isScrolled = () => window.scrollY > 48;

// Light is the default. The choice is a data-theme attribute on <html>, set again in index.html on the next visit.
const ThemeButton = () => {
  const [dark, setDark] = useState(document.documentElement.dataset.theme === "dark");
  const toggle = () => {
    const next = !dark;
    if (next) document.documentElement.dataset.theme = "dark";
    else delete document.documentElement.dataset.theme;
    try {
      localStorage.setItem("theme", next ? "dark" : "light");
    } catch {
      // Storage is blocked: the choice lasts until the page is closed.
    }
    setDark(next);
  };
  return (
    <button type="button" className="theme-button" aria-label="Dark mode" aria-pressed={dark} onClick={toggle}>
      <svg viewBox="0 0 24 24" aria-hidden="true">
        {dark ? (
          <path d="M12 8a4 4 0 1 0 0 8 4 4 0 0 0 0-8zM12 2v2.5M12 19.5V22M2 12h2.5M19.5 12H22M4.9 4.9l1.8 1.8M17.3 17.3l1.8 1.8M4.9 19.1l1.8-1.8M17.3 6.7l1.8-1.8" />
        ) : (
          <path d="M20 14.5A8.5 8.5 0 0 1 9.5 4a8.5 8.5 0 1 0 10.5 10.5z" />
        )}
      </svg>
      <span className="theme-label">Dark mode</span>
    </button>
  );
};

const Nav = () => {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(isScrolled);
  useEffect(() => {
    // The sections do not exist yet when the browser looks for a link's #target, so go there now.
    const target = document.getElementById(window.location.hash.slice(1));
    if (target && window.scrollY === 0) target.scrollIntoView({ behavior: "instant" });
    const update = () => setScrolled(isScrolled());
    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, []);
  return (
    <nav className={`nav ${scrolled || open ? "nav-shown" : ""}`}>
      <div className="container nav-inner">
        <a href="#top" className="nav-brand">
          Chicago Symposium on AI Alignment
        </a>
        <button
          type="button"
          className="nav-toggle"
          aria-controls="nav-links"
          aria-label="Toggle navigation"
          aria-expanded={open}
          onClick={() => setOpen(!open)}>
          <span />
          <span />
          <span />
        </button>
        <ul id="nav-links" className={`nav-links ${open ? "nav-links-open" : ""}`}>
          {navLinks.map(([label, id]) => (
            <li key={id}>
              <a href={`#${id}`} onClick={() => setOpen(false)}>
                {label}
              </a>
            </li>
          ))}
          <li>
            <ThemeButton />
          </li>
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

// Small line icons beside the date and the venue in the hero.
const metaIcons = {
  when: "M4 6h16v14H4zM4 10h16M8 3v5M16 3v5",
  where: "M12 21s-7-6.2-7-11.5a7 7 0 0 1 14 0C19 14.8 12 21 12 21zM12 12a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5z",
};

const Hero = () => (
  <header id="top" className="hero">
    <div className="container">
      <ul className="hero-meta">
        {["when", "where"].map((id) => (
          <li key={id}>
            <svg className="hero-icon" viewBox="0 0 24 24" aria-hidden="true">
              <path d={metaIcons[id]} />
            </svg>
            <span>
              {event[id]}
              <NoteStar id={id} />
            </span>
          </li>
        ))}
      </ul>
      <h1 className="hero-title">{event.name}</h1>
      <p className="hero-edition">{event.edition}</p>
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
    </div>
  </header>
);

const About = () => (
  <Section id="about" title="A hub for alignment research">
    <div className="about-wrap">
      <figure className="about-figure">
        <img
          src={forum}
          width="1100"
          height="1100"
          alt="The David Rubenstein Forum tower at sunset, with Rockefeller Chapel and the downtown skyline behind it"
        />
        <figcaption>The David Rubenstein Forum, home of the first symposium in 2025. Photo: Brett Beyer.</figcaption>
      </figure>
      <p className="about-lede">{event.summary}</p>
      <p className="about-size">
        {event.who}
        <NoteStar id="who" />
      </p>
      {mission.map((p, i) => (
        <p key={i}>{p}</p>
      ))}
    </div>
  </Section>
);

const Tracks = () => (
  <Section id="tracks" tone="tint" title="Tracks">
    <p className="lede">{tracksIntro}</p>
    <div className="track-grid">
      {tracks.map((track, i) => (
        <article key={track.name} className="track-card">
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
  <Section id="submit" label="Call for submissions" title="Three ways to take part">
    <div className="route-grid">
      {routes.map((route, i) => (
        <article key={route.name} className="route">
          <div className="item-head">
            <h3>{route.name}</h3>
            <p className="item-label">Route {i + 1}</p>
          </div>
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
            <p className="submit-note">{event.submissionsNote}</p>
            <a className="button button-primary" href={interestUrl}>
              Register interest
            </a>
          </div>
        )}
      </div>
      <div>
        <h3 className="subhead">Key dates (tentative)</h3>
        <ol className="date-list">
          {dates.map((d) => (
            <li key={d.label}>
              <span className="date-list-date">{d.date}</span>
              <span>{d.label}</span>
            </li>
          ))}
        </ol>
      </div>
    </div>
  </Section>
);

const Program = () => (
  <Section id="program" tone="dark" label="Three days" title="Program">
    <p className="lede">{program.intro}</p>
    <div className="day-grid">
      {program.days.map((d) => (
        <article key={d.day} className="day">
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
  <Section tone="tint" label="Beyond the weekend" title="From ideas to funded research">
    <div className="after-list">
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
  <ul className="person-list">
    {people.map((p) => (
      <li key={p.name} className="person">
        <p className="person-name">{p.name}</p>
        <p className="person-role">{p.role}</p>
        {p.affiliation && <p className="person-affiliation">{p.affiliation}</p>}
      </li>
    ))}
  </ul>
);

const People = () => (
  <Section id="people" tone="tint" label="Who's involved" title="People">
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
  <Section label="Building on 2025" title="The first Chicago Symposium">
    <div className="first-grid">
      <div className="prose">
        <p>{firstEdition.summary}</p>
        <p>{firstEdition.changes}</p>
        <p>
          <a className="text-link" href={firstEdition.archiveUrl}>
            {firstEdition.archiveLabel}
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
  const answerId = useId();
  return (
    <div className="faq-item">
      <button
        type="button"
        className="faq-q"
        aria-expanded={open}
        aria-controls={open ? answerId : undefined}
        onClick={() => setOpen(!open)}>
        <span>{q}</span>
        <span className="faq-icon" aria-hidden="true">
          {open ? "−" : "+"}
        </span>
      </button>
      {open && (
        <p id={answerId} className="faq-a">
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
  <Section id="faq" tone="tint" label="Questions" title="FAQ">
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
      <TowerMenu items={navLinks} />
    </>
  );
}

export default App;
