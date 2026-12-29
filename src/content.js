// All site text lives here. Edit this file to update names, dates and links.

export const event = {
  // Shown in a bar at the very top of the page. Leave empty to hide the bar.
  statusLabel: "Tentative plan",
  name: "Chicago Symposium on AI Alignment",
  edition: "Second edition of the Chicago Symposium on Transformative AI",
  summary:
    "A three-day research symposium catalyzing research collaborations and ideas in AI alignment, bringing together faculty, graduate, undergraduate, and independent researchers, along with nonprofits and AI labs from the Midwest and beyond.",
  when: "May 2027, Friday to Sunday",
  where: "David Rubenstein Forum, University of Chicago",
  who: "120 to 180 researchers",
  // Paste the interest form's link here. While it is empty, "Register interest" opens an email to the contacts below.
  interestFormUrl: "https://forms.gle/QoD6zw2k3sDx5jt6A",
  // Leave a URL empty to hide its button.
  submissionsUrl: "",
  submissionsNote: "The call for submissions opens in January 2027.",
  manifundUrl: "",
  lessWrongUrl: "",
};

// Disclaimers at the bottom of the page. In the header, a star after the date, venue and headcount links to each one.
// Delete a note to remove its star too.
export const notes = {
  when: {
    label: "Date",
    text: "We're planning for a weekend in May 2027. The symposium will be confirmed once funding and venue agreements are final, so please wait for our confirmation before booking travel.",
  },
  where: {
    label: "Venue",
    text: "The Rubenstein Forum is our planned venue. The booking isn't final yet.",
  },
  who: {
    label: "Attendance",
    text: "120 to 180 is our planning range and depends on funding. It also counts organizers, sponsors and funders.",
  },
};

export const mission = [
  "Alignment researchers spread across graduate programs, faculty appointments, AI labs, nonprofits, and independent work need a venue to find collaborators and accelerate their research.",
  "Our hosts, the Siebel School of Computing and Data Science and UChicago XLab, draw on complementary strengths in computer science, engineering, mathematics, physics and economics. By connecting that base with independent researchers, nonprofits, and labs, the symposium aims to catalyze alignment research ideas into real collaborations, rigorous experiments and frontier-applicable methods. We're also designing an alignment-focused review process for full papers, research plans, and representative work.",
  "Our scope is AI alignment: understanding and shaping AI systems' goals, motivations and behavior so that they remain aligned with human volition. We want to research how alignment can be established and preserved across training, scaling, and, in the most challenging case, self-improvement.",
];

export const tracksIntro =
  "Each track is about alignment, not capabilities. Because alignment is not assumed to be solved, the tracks outline possible approaches rather than settled solutions. We prefer quantitative results and empirical evaluations that test theories.";

export const tracks = [
  {
    name: "Interpretability & Learning Dynamics",
    art: "interpretability",
    description:
      "We cannot trust models we cannot understand. This track develops techniques and unified theories for representing what models learn across levels of abstraction, and how that changes over training and time, so we can verify which alignment-relevant properties a model has acquired.",
    topics: [
      "mechanistic interpretability",
      "developmental interpretability",
      "singular learning theory",
      "dynamical systems theory",
      "geometric interpretability",
      "natural latents",
      "computational mechanics",
      "belief-state geometry",
      "probes",
      "phase transitions",
      "learning and training dynamics",
      "information-theoretic analysis",
    ],
  },
  {
    name: "Value Alignment & Agent Foundations",
    art: "alignment",
    description:
      "How models respond to incentives and rewards in ambiguous environments, especially as they modify or adapt, goes beyond standard reinforcement learning. This track explores approaches for incentivizing agents to act on human intent: technically, economically and philosophically.",
    topics: [
      "agent foundations",
      "embedded agency",
      "corrigibility",
      "decision theory",
      "reward learning theory",
      "value and preference learning",
      "inner vs. outer alignment",
      "causal incentives",
      "reward hacking",
      "mechanism design",
      "game theory and multi-agent systems",
      "moral philosophy and metaethics",
    ],
  },
  {
    name: "Scalable Oversight & Robustness",
    art: "oversight",
    description:
      "Frontier labs are scaling intelligence across agents, contexts and architectures. How can alignment stay invariant across scale? How can errors self-correct? How can values generalize from a weaker aligned model to a stronger learner? This track confronts keeping self-improving systems aligned.",
    topics: [
      "debate",
      "weak-to-strong generalization",
      "iterated distillation and amplification",
      "recursive reward modeling",
      "constitutional AI",
      "adversarial robustness",
      "error correction",
      "scale invariance",
      "multi-agent scaling",
      "complexity theory",
      "formal verification",
      "statistical guarantees",
      "deterministic guarantees",
      "self-modifying systems",
    ],
  },
  {
    name: "Open Track",
    art: "open",
    description:
      "Alignment research that does not fall under the other three tracks.",
    topics: [
      "alignment metascience",
      "replications",
      "evals",
      "model welfare",
      "miscellaneous alignment research",
    ],
  },
];

export const routes = [
  {
    name: "Full paper",
    who: "For completed research",
    description:
      "Submit a full paper about two months before the symposium. Topic-matched reviewers decide acceptance against the review criteria, overseen by each track's meta-reviewers.",
  },
  {
    name: "Research plan abstract",
    who: "For new ideas looking for collaborators",
    description:
      "Describe your theory of change; your research plan, experimental setup and unknowns; and the resources, collaborators or risks involved. Accepted abstracts join the idea archive and are grouped into collaborator cohorts before the event.",
  },
  {
    name: "Representative work",
    who: "For faculty and senior researchers",
    description:
      "Share an existing paper and one page on the collaborations you want to start or extend.",
  },
];

export const review = {
  title: "An alignment-centered review process",
  intro: "We judge submissions on what they contribute to alignment, not on gains in capabilities.",
  // Full papers only. The link goes on linkText.
  papers: {
    text: "For full papers, our review and AI-use policies will be adapted from the",
    linkText: "Alignment Journal's guide for reviewers",
    url: "https://www.alignmentjournal.org/open/guide-for-reviewers",
  },
  notes: [
    "Research plan abstracts are judged on whether the theory of change is worth the resources, whether the plan can reach it, and whether the resources and collaborators fit the setup.",
    "Idea archive entries are non-archival, like a conference workshop, so they do not use up publication rights.",
  ],
};

// Tentative; update as dates are confirmed.
export const dates = [
  { date: "Jan 2027", label: "Call for research submissions opens" },
  { date: "Mar 15, 2027", label: "Submission deadline" },
  { date: "Mar to Apr 2027", label: "Review period" },
  { date: "Apr 2027", label: "Final decisions" },
  { date: "May 2027", label: "Symposium at the Rubenstein Forum" },
];

export const program = {
  intro:
    "Each day, one room runs a scheduled program of talks while another stays open as an unconference for self-proposed sessions, discussions and one-on-ones. Attendees can follow the talks, direct their own day, or move between the two. Sessions and meetings are arranged through the conference app.",
  days: [
    {
      day: "Friday",
      items: [
        "Arrival, registration and app onboarding",
        "Alignment problem orientation for researchers from adjacent fields",
        "Quantitative evaluation design workshop",
        "Poster session: idea archive and representative work",
        "Grant writing workshop: meet the funders",
      ],
    },
    {
      day: "Saturday",
      items: [
        "Alignment problem, research mission and tracks overview",
        "Direction-setting keynote",
        "Invited research talks",
        "Research cohort matching meetings chosen through review",
        "The AI safety research funding landscape",
      ],
    },
    {
      day: "Sunday",
      items: [
        "Invited research talks",
        "Lightning research pitches with live feedback",
        "Cross-track synthesis panel",
        "Grant writing workshop: research seeded and commitments made",
        "Closing dinner in the City View Room",
      ],
    },
  ],
};

export const afterEvent = [
  {
    name: "Alignment Theory Hub Seed Fund",
    description:
      "Pending funding, the most promising reviewed projects from student researchers in each track can receive seed grants, compute and research oversight through UChicago XLab, to keep collaborations going after the symposium.",
  },
  {
    name: "Funder workshops",
    description:
      "Research funders lead grant writing workshops, explain their application processes and discuss proposals directly with researchers.",
  },
  {
    name: "Idea archive",
    description:
      "Accepted abstracts and representative work stay in a public archive, so ideas and collaborator matches outlast the weekend.",
  },
];

// Confirmed only. Add people here once they accept.
export const metaReviewers = [
  { name: "Daniel Herrmann", role: "Interpretability", affiliation: "UNC / ∃xProof AI" },
  { name: "Rainer Engelken", role: "Learning Dynamics", affiliation: "UIUC Electrical & Computer Engineering" },
  { name: "Aydin Mohseni", role: "Value Alignment", affiliation: "CMU / ∃xProof AI" },
  { name: "Kate Donahue", role: "Value Alignment", affiliation: "UIUC Computer Science" },
  { name: "Abram Demski", role: "Agent Foundations", affiliation: "Resolution" },
  { name: "Paul Rapoport", role: "Agent Foundations", affiliation: "UChicago / MATS" },
  { name: "Haohan Wang", role: "Robustness", affiliation: "UIUC Information Sciences" },
  { name: "Nalin Wadhwa", role: "Scalable Oversight: Formal Verification", affiliation: "UIUC Computer Science" },
  { name: "Zephaniah Roe", role: "Open Track: Replications", affiliation: "UChicago XLab" },
  { name: "Dan MacKinlay", role: "Meta-review setup", affiliation: "Alignment Journal" },
];

export const organizers = [
  { name: "Evan Coats", role: "Co-Chair", affiliation: "UIUC Siebel School" },
  { name: "Jo Jiao", role: "Co-Chair", affiliation: "UChicago XLab; organizer of the first symposium" },
  { name: "Chirag Rastogi", role: "Lead Organizer", affiliation: "UIUC Siebel School" },
  { name: "Madeleine Hoffman", role: "Lead Organizer", affiliation: "UChicago XLab" },
  { name: "Veronica Gordi", role: "Outreach Lead" },
];

export const hosts = [
  { name: "Siebel School of Computing and Data Science, UIUC", role: "Co-host and review", url: "https://siebelschool.illinois.edu/" },
  { name: "UChicago Existential Risk Laboratory (XLab)", role: "Co-host and venue", url: "https://xrisk.uchicago.edu/" },
];

export const partners = [
  { name: "Alignment Journal", role: "Partner", url: "https://alignmentjournal.org/" },
  { name: "FAR.AI", role: "Event Coordination", url: "https://www.far.ai/" },
];

export const firstEdition = {
  summary:
    "The first Chicago Symposium, on Transformative AI, was held in March 2025 at the Rubenstein Forum for about 50 undergraduates, industry professionals and speakers. 92% of survey respondents reported progress in their AI world models, research directions, next steps, or connections with peers and mentors.",
  quote:
    "The symposium was generally pretty transformative for both my overarching picture and filling in the details for subgoals/local maxima to pursue. … I think I've recovered the magic that initially drew me to AI.",
  quoteSource: "2025 attendee",
  changes:
    "Attendees asked for more technical depth, joint project work and one-on-one time. This edition responds with reviewed research submissions, a two-room format, collaborator cohorts, app-booked meetings and faculty-focused programming.",
  // The 2025 website is kept as a static copy in public/2025.
  archiveUrl: "/2025/",
  archiveLabel: "Visit the 2025 symposium website",
  archiveFooterLabel: "2025 symposium website",
};

// An answer with a link ends in link.text and a period.
const interestForm = { text: "interest form", url: event.interestFormUrl };

export const faq = [
  {
    q: "Who should attend?",
    a: "Researchers working on AI alignment or bringing expertise from adjacent fields: faculty, postdocs, graduate students, undergraduates, independent researchers, and people at nonprofits and AI labs. You don't need to be based in the Midwest. We plan for roughly half of the places to go to UIUC, UChicago and other Midwest institutions, and the rest to people from elsewhere. Invited speakers, reviewers and funders will be there too.",
  },
  {
    q: "Do I need to submit something to attend?",
    a: "Yes, unless you are coming as an invited speaker, reviewer, funder, sponsor or volunteer. You can submit a full paper, a research plan abstract or, if you are faculty or a senior researcher, representative work. If you are not sure which fits, tell us in the",
    link: interestForm,
  },
  {
    q: "I'm new to alignment but strong in math, physics or economics. Is this for me?",
    a: "Yes. A goal of the symposium is to bring researchers with deep technical expertise but limited AI safety context into alignment work. Friday includes an orientation session on the alignment problem for researchers from adjacent fields.",
  },
  {
    q: "Is capabilities research in scope?",
    a: "No. We want alignment techniques that generalize to capable, competitive models, but research that mainly advances capabilities is out of scope.",
  },
  {
    q: "Will idea archive submissions count as publications?",
    a: "No. Research plan abstracts and representative work are non-archival, like a conference workshop, so you keep your publication rights.",
  },
  {
    q: "How do I get involved as an organizer or reviewer?",
    a: "Volunteer organizers are mostly students who run university AI safety groups. To help or to review, email the organizers below or fill in the",
    link: interestForm,
  },
];

export const contacts = ["efcoats2@illinois.edu", "chiragr2@illinois.edu"];

// The email that "Register interest" opens until interestFormUrl is set.
export const interestEmail = {
  subject: "Interest in the Chicago Symposium on AI Alignment",
  lines: [
    "Name:",
    "Affiliation:",
    "Track or research area:",
    "How I'd like to take part (submit research, attend, review):",
  ],
};
