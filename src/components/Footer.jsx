import { socialLinks } from "../data/socialLinks";

function SocialIcon({ viewBox, path }) {
  return (
    <svg className="footer__icon" viewBox={viewBox} aria-hidden="true">
      <path d={path} />
    </svg>
  );
}

function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="footer" id="footer">
      <div className="footer__panel">
        <p className="footer__disclaimer">
          <strong>DISCLAIMER</strong> Deriv offers options and other complex
          derivatives, which may not be suitable for everyone. You could lose all
          the money you invest. Never invest money you cannot afford to lose, and
          never trade with borrowed money. Before trading, make sure you
          understand the risks and learn about responsible trading.
        </p>

        <h2 className="footer__contact">Contact us</h2>

        <ul className="footer__socials" role="list">
          {socialLinks.map(({ name, modifier, href, viewBox, path }) => {
            const className = `footer__social footer__social--${modifier}`;
            // mailto opens the mail app, no need for a new tab
            const opensNewTab = href.startsWith("https://");

            return (
              <li key={name}>
                {href ? (
                  <a
                    className={className}
                    href={href}
                    target={opensNewTab ? "_blank" : undefined}
                    rel={opensNewTab ? "noopener noreferrer" : undefined}
                    aria-label={
                      opensNewTab ? `${name} (opens in a new tab)` : name
                    }
                  >
                    <SocialIcon viewBox={viewBox} path={path} />
                  </a>
                ) : (
                  <span className={`${className} footer__social--soon`}>
                    <SocialIcon viewBox={viewBox} path={path} />
                    <span className="footer__sr-only">{name} coming soon</span>
                  </span>
                )}
              </li>
            );
          })}
        </ul>

        <p className="footer__copyright">&copy; {year} Arysam Traders</p>
      </div>
    </footer>
  );
}

export default Footer;