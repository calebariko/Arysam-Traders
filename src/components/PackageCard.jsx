import { getWhatsAppUrl } from "../data/contact";
import { packageItems } from "../data/courses";
import RevealItem from "./RevealItem";

function PackageCard({ id, name, price, includes, delay }) {
  const message = `Hello, I am interested in the ${id} level package!`;

  return (
    <RevealItem className="packages__card" delay={delay}>
      <h3 className="packages__name">{name}</h3>
      <p className="packages__price">{price}</p>

      <ul className="packages__items" role="list">
        {packageItems.map((item) => {
          const included = includes.includes(item);
          return (
            <li
              key={item}
              className={
                included
                  ? "packages__item"
                  : "packages__item packages__item--off"
              }
            >
              {item}
              {!included && (
                <span className="packages__off">Not included</span>
              )}
            </li>
          );
        })}
      </ul>

      <a
        className="packages__btn"
        href={getWhatsAppUrl(message)}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`Buy on WhatsApp: ${name} package (opens in a new tab)`}
      >
        Buy on WhatsApp
      </a>
    </RevealItem>
  );
}

export default PackageCard;