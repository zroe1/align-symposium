// Pictures for the research track cards, each built around a concept from that track's research.
// The animated versions are the SVG files in public/tracks, named after each kind below unless it names
// another file. The stills are the same pictures without motion, for visitors whose device asks for less.

import interpretability from "./assets/track-interpretability.webp";
import alignment from "./assets/track-alignment.webp";
import oversight from "./assets/track-oversight-search-still.svg";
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
    file: "oversight-search",
    alt: "A debate tree searched from the root: several branches are tried and given up part way before one path is confirmed, down to a single leaf",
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
        src={`${process.env.PUBLIC_URL}/tracks/${art.file || kind}.svg`}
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
