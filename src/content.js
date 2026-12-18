// Site content for the Chicago Symposium on AI Alignment (2027).
// Edit this file to update names, dates and links without touching components.

export const event = {
  name: "Chicago Symposium on AI Alignment",
  tagline:
    "A research symposium where Midwest and industry researchers present and review alignment work, find collaborators, and seed new projects.",
  dates: "Week of May 3, 2027",
  venue: "University of Chicago",
  // Set to a URL to show the button in the header and the "Get involved" section.
  submissionsUrl: "",
  submissionsLabel: "Call for submissions opens December 21",
  manifundUrl: "",
  lessWrongUrl: "",
};

export const tracks = [
  {
    name: "Scalable Oversight & Robustness",
    description:
      "Methods for supervising systems that may exceed human ability, and for making their behavior hold up under pressure and distribution shift.",
  },
  {
    name: "Interpretability & Learning Dynamics",
    description:
      "Understanding what models represent and compute, and how those representations and behaviors form during training.",
  },
  {
    name: "Value Alignment & Agent Foundations",
    description:
      "What it means for an AI system to act on human values, and the theory of agency, decision-making and goals behind that question.",
  },
  {
    name: "Open Track",
    description: "Strong alignment work that does not fit neatly into one of the three tracks.",
  },
];

// Confirmed only. Add people here once they have accepted.
export const metaReviewers = [
  { name: "Dan MacKinlay", role: "Meta-review setup", affiliation: "Alignment Journal" },
  { name: "Kate Donahue", role: "Value Alignment", affiliation: "UIUC Computer Science" },
  { name: "Haohan Wang", role: "Robustness", affiliation: "UIUC Computer Science" },
  { name: "Zephaniah Roe", role: "Open Track", affiliation: "UChicago XLab" },
  { name: "Paul Rapoport", role: "Agent Foundations", affiliation: "UChicago / MATS" },
];

export const organizers = [
  { name: "Evan Coats", role: "General Chair", affiliation: "UIUC, AI Alignment @ Illinois" },
  { name: "Jo Jiao", role: "Co-Chair", affiliation: "UChicago, MATS" },
  { name: "Chirag Rastogi", role: "Lead Organizer", affiliation: "UIUC" },
  { name: "Madeleine Hoffman", role: "Lead Organizer & Research Manager", affiliation: "UChicago XLab" },
];

export const hosts = [
  { name: "UChicago Existential Risk Laboratory (XLab)", url: "https://xrisk.uchicago.edu/" },
  { name: "Siebel School of Computing and Data Science, UIUC", url: "https://siebelschool.illinois.edu/" },
  { name: "AI Alignment @ Illinois", url: "https://aialignmentillinois.org/" },
];

export const partners = [{ name: "Alignment Journal", url: "https://alignmentjournal.org/" }];

export const contacts = ["jialingjiao@uchicago.edu"];
