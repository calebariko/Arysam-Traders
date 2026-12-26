import { Link } from "react-router";
import HeroChart from "./HeroChart";
import { GENERAL_ENQUIRY_MESSAGE, getWhatsAppUrl } from "../data/contact";
import { bots } from "../data/resources";

const WHATSAPP_URL = getWhatsAppUrl(GENERAL_ENQUIRY_MESSAGE);

function Hero() {
  return (
    <section className="hero" aria-labelledby="hero-title">
      <div className="hero__inner">
        <div className="hero__copy">
          <p className="hero__kicker">strategy + discipline = profitability</p>
          <h1 className="hero__title" id="hero-title">
            Learn it. Demo it.{" "}
            <span className="hero__title-accent">Then trade it.</span>
          </h1>
          <p className="hero__description">
            Navigate the world of trading with confidence. Whether you are new
            to trading or a seasoned pro, we provide the resources and knowledge
            to help you succeed.
          </p>

          <div className="hero__actions">
            <Link to="/resources" className="hero__btn hero__btn--primary">
              <svg
                width="18"
                height="18"
                viewBox="0 0 24 24"
                aria-hidden="true"
              >
                <path
                  d="M12 4v11m-5-5 5 5 5-5M5 20h14"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.4"
                  strokeLinecap="round"
                />
              </svg>
              Get free bots
            </Link>
            <a
              href={WHATSAPP_URL}
              className="hero__btn hero__btn--ghost"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Chat on WhatsApp (opens in a new tab)"
            >
              <svg
                width="20"
                height="20"
                viewBox="0 0 30 30"
                aria-hidden="true"
              >
                <path
                  fill="currentColor"
                  d="M15 3C8.4 3 3 8.4 3 15c0 2.3.6 4.4 1.7 6.2L3.1 27l6-1.6C10.8 26.4 12.8 27 15 27c6.6 0 12-5.4 12-12S21.6 3 15 3zm6.1 16.1c-.3.7-1.5 1.4-2 1.5-.5 0-1.1.2-3.6-.8-3-1.2-4.9-4.3-5.1-4.5-.1-.2-1.2-1.6-1.2-3.1s.8-2.2 1-2.5c.3-.3.6-.4.8-.4h.6c.2 0 .4 0 .7.5l.9 2.2c.1.2.1.3 0 .5l-.6.8c-.1.1-.3.3-.1.6s.8 1.2 1.7 2c1.1 1 2.1 1.3 2.4 1.5.3.1.5.1.6-.1l.9-1c.2-.3.4-.2.7-.1l2 1c.3.1.5.2.6.4 0 .1 0 .7-.3 1.5z"
                />
              </svg>
              Chat on WhatsApp
            </a>
          </div>
        </div>

        <div className="hero__visual">
          <div className="hero__chart-area">
            <HeroChart />
          </div>
          <ul className="hero__chips" role="list">
            <li className="hero__chip hero__chip--demo">
              <span className="hero__chip-dot" aria-hidden="true"></span>
              Test on demo first
            </li>
            <li className="hero__chip hero__chip--bots">
              <strong>{bots.length}</strong> free Deriv bots
            </li>
          </ul>
          <p className="hero__note">Illustration only</p>
        </div>
      </div>
    </section>
  );
}

export default Hero;
