import { DERIV_URL, GENERAL_ENQUIRY_MESSAGE, getWhatsAppUrl } from "../data/contact";
import useInView from "../hooks/useInView";
import SectionTitle from "./SectionTitle";

const WHATSAPP_URL = getWhatsAppUrl(GENERAL_ENQUIRY_MESSAGE);

function HomeCta() {
  const [ref, isInView] = useInView(0.4);

  return (
    <section
      className={`cta${isInView ? " cta--visible" : ""}`}
      aria-labelledby="cta-title"
      ref={ref}
    >
      <div className="cta__card">
        {/* decorative line, hidden from screen readers */}
        <svg
          className="cta__chart"
          viewBox="0 0 1200 200"
          preserveAspectRatio="none"
          aria-hidden="true"
        >
          <path
            className="cta__line"
            d="M0 180 L90 160 160 172 250 130 330 148 420 118 500 140 600 104 690 122 780 82 860 100 960 56 1040 74 1120 36 1200 14"
          />
        </svg>

        <SectionTitle id="cta-title" className="cta__title">
          Your next step starts on demo.
        </SectionTitle>
        <p className="cta__desc">
          Open a free Deriv account and practise with virtual funds. Switch to
          real when you are ready.
        </p>
        <a
          href={DERIV_URL}
          className="cta__btn"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Create a free Deriv account (opens in a new tab)"
        >
          Create a free Deriv account
          <span aria-hidden="true"> ↗</span>
        </a>
        <a
          href={WHATSAPP_URL}
          className="cta__link"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Ask us on WhatsApp (opens in a new tab)"
        >
          Ask us on WhatsApp
        </a>
      </div>
    </section>
  );
}

export default HomeCta;