import { Stats } from "../data/stats";
import useCountUp from "../hooks/useCountUp";
import useInView from "../hooks/useInView";

function Statsection() {
  const [ref, isInView] = useInView(0.5);
  const progress = useCountUp(100, isInView);

  return (
    <section
      className="stats"
      aria-label="Arysam Traders at a glance"
      ref={ref}
    >
      <dl className="stats__list">
        {Stats.map((stat) => {
          const { value, suffix, label } = stat;
          const count = Math.round((value * progress) / 100);

          return (
            <div className="stats__item" key={label}>
              <dt className="stats__label">{label}</dt>
              <dd className="stats__value">
                <span aria-hidden="true">
                  {count}
                  {suffix}
                </span>
                <span className="stats__sr-only">
                  {value}
                  {suffix}
                </span>
              </dd>
            </div>
          );
        })}
      </dl>
    </section>
  );
}

export default Statsection;
