import { Link } from "react-router";
import { bots, strategies, tools } from "../data/resources";
import PillStack from "./PillStack";
import SectionTitle from "./SectionTitle";

// builds the link for each pill
const toSlug = (name) => name.toLowerCase().replaceAll(" ", "-");
const tag = (list, type) =>
  list.map((item) => ({
    ...item,
    type,
    to: `/resources#${toSlug(item.name)}`,
  }));
const PILLS = [
  ...tag(tools.slice(0, 1), "Tool"),
  ...tag(bots.slice(0, 3), "Bot"),
  ...tag(strategies.slice(0, 2), "Strategy"),
  ...tag(tools.slice(1), "Tool"),
];
const TOTAL = bots.length + strategies.length + tools.length;

function ResourcesPreview() {
  return (
    <section
      className="resources"
      id="resources"
      aria-labelledby="resources-title"
    >
      <div className="resources__inner">
        <div>
          <SectionTitle id="resources-title" className="resources__title">
            Resources
          </SectionTitle>
          <p className="resources__lead">
            Access your favourite bots, strategies and tools for free
          </p>
          <p className="resources__desc">
            Practise with them on a demo account first. Once you understand how
            they behave and feel confident, take them to your real account.
          </p>
          <p className="resources__note">Trade responsibly</p>
          <Link to="/resources" className="resources__btn">
            Get free resources
          </Link>
        </div>

        <div className="resources__showcase">
          <div className="resources__vault">
            <p className="resources__vault-head">Free vault</p>
            <p className="resources__total">{TOTAL}</p>
            <p className="resources__count">
              {bots.length} bots · {strategies.length} strategies ·{" "}
              {tools.length} tools
            </p>
          </div>
          <PillStack items={PILLS} showPauseButton />
        </div>
      </div>
    </section>
  );
}

export default ResourcesPreview;