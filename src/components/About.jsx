import { aboutSteps } from "../data/aboutSteps";
import useInView from "../hooks/useInView";
import SectionTitle from "./SectionTitle";

function About() {
  const [stepsRef, isInView] = useInView(0.2);
  return (
    <section className="about" id="about" aria-labelledby="about-title">
      <div className="about__inner">
        <div>
          <SectionTitle id="about-title" className="title--about about__title">
            About us
          </SectionTitle>
          <p className="about__lead">
            Arysam Traders is a group of experienced traders with over five
            years in the trading industry.
          </p>
          <p className="about__focus">
            Our main focus is the trading of options on the Deriv platform.
          </p>
        </div>

        <ol
          ref={stepsRef}
          className={`about__steps ${isInView ? "is-visible" : ""}`}
          role="list"
        >
          {aboutSteps.map(({ title, text }) => (
            <li className="about__step" key={title}>
              <h3 className="about__step-title">{title}</h3>
              <p className="about__step-text">{text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

export default About;
