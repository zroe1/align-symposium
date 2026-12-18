import "./Header.css";
import headerImg from "./symposium.jpg";
import mobileHeaderImg from "./mobile_symposium.jpg";
import smallerMobileHeaderImg from "./smaller_mobile_symposium.jpg";
import { event } from "../content";

const Header = () => {
  return (
    <header className="header-container">
      <img src={headerImg} alt="Symposium" className="header-img" id="header-img-desktop" />
      <img src={mobileHeaderImg} alt="Symposium" className="header-img" id="header-img-mobile" />
      <img
        src={smallerMobileHeaderImg}
        alt="Symposium"
        className="header-img"
        id="smaller-header-img-mobile"
      />
      <div className="header-text-container">
        <h1 className="header-text">{event.name}</h1>
        <p className="header-description">{event.tagline}</p>
        <p className="header-description">
          {event.dates} &middot; {event.venue}
        </p>
        {event.submissionsUrl ? (
          <a href={event.submissionsUrl} className="header-button">
            Submit your work
          </a>
        ) : (
          <p className="header-description">
            <b>{event.submissionsLabel}</b>
          </p>
        )}
      </div>
    </header>
  );
};

export default Header;
