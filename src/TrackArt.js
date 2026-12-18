// Illustrations for the research track cards. Each one is a computed image
// built around a concept from that track's research.

import interpretability from "./assets/track-interpretability.webp";
import alignment from "./assets/track-alignment.webp";
import oversight from "./assets/track-oversight.webp";
import open from "./assets/track-open.webp";

const arts = {
  interpretability: {
    src: interpretability,
    alt: "A neural network with one circuit highlighted, next to training paths descending a loss landscape",
  },
  alignment: {
    src: alignment,
    alt: "An agent following its policy through a gridworld toward a goal",
  },
  oversight: {
    src: oversight,
    alt: "A debate tree with a single path highlighted from the root to one leaf",
  },
  open: {
    src: open,
    alt: "A map of research with three clusters and scattered work outside them",
  },
};

const TrackArt = ({ kind }) => {
  const art = arts[kind];
  return art ? (
    <img
      className="track-art"
      src={art.src}
      alt={art.alt}
      width="1400"
      height="424"
      loading="lazy"
      decoding="async"
    />
  ) : null;
};

export default TrackArt;
