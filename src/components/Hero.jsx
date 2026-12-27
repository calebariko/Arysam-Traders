import { Link } from "react-router";
import HeroChart from "./HeroChart";
import {
  DERIV_URL,
  GENERAL_ENQUIRY_MESSAGE,
  getWhatsAppUrl,
} from "../data/contact";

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
              href={DERIV_URL}
              className="hero__btn hero__btn--ghost"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Create a free Deriv account (opens in a new tab)"
            >
              Create a free Deriv account
              <span aria-hidden="true">↗</span>
            </a>
          </div>

          <p className="hero__whatsapp">
            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Chat with us on WhatsApp (opens in a new tab)"
            >
              Chat with us on WhatsApp <span aria-hidden="true">↗</span>
            </a>
          </p>
        </div>

        <div className="hero__visual">
          <div className="hero__chart-area">
            <HeroChart />
          </div>
          <p className="hero__note">Illustration only</p>
        </div>
      </div>
    </section>
  );
}

export default Hero;