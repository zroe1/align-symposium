// Pictures for the research track cards, each built around a concept from that track's research.
// The animated versions are the SVG files in public/tracks, named after each kind below. The WebP
// files are the same pictures standing still, for visitors whose device asks for less motion.

import interpretability from "./assets/track-interpretability.webp";
import alignment from "./assets/track-alignment.webp";
import oversight from "./assets/track-oversight.webp";
import open from "./assets/track-open.webp";

const arts = {
  interpretability: {
    still: interpretability,
    alt: "A neural network with one circuit highlighted, next to training paths descending a loss landscape",
  },
  alignment: {
    still: alignment,
    alt: "An agent following its policy through a gridworld toward a goal",
  },
  oversight: {
    still: oversight,
    alt: "A debate tree with a single path highlighted from the root to one leaf",
  },
  open: {
    still: open,
    alt: "A map of research with three clusters and scattered work outside them",
  },
};

const TrackArt = ({ kind }) => {
  const art = arts[kind];
  return art ? (
    <picture>
      <source media="(prefers-reduced-motion: reduce)" srcSet={art.still} />
      <img
        className="track-art"
        src={`${process.env.PUBLIC_URL}/tracks/${kind}.svg`}
        alt={art.alt}
        width="1400"
        height="424"
        loading="lazy"
        decoding="async"
      />
    </picture>
  ) : null;
};

export default TrackArt;
