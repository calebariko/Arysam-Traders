import { useState } from "react";
import { useLocation } from "react-router";
import CopyPassword from "../components/CopyPassword";
import ResourceCard from "../components/ResourceCard";
import {
  bots,
  strategies,
  tools,
  toSlug,
  resourceTabs,
  filters,
  filterGroups,
  botSteps,
} from "../data/resources";

const driveUrl = (fileId) =>
  `https://drive.google.com/uc?export=download&id=${fileId}`;

// which tab holds the card named in the address, e.g. /resources#over-2-by-arysam
function tabFromSlug(slug) {
  const holds = (list) => list.some(({ name }) => toSlug(name) === slug);
  if (holds(strategies)) return "strategies";
  if (holds(tools)) return "tools";
  return "bots";
}

function Resources() {
  const { hash } = useLocation();
  const target = hash.slice(1);
  const [tab, setTab] = useState(() => tabFromSlug(target));
  const [slideFrom, setSlideFrom] = useState(null);
  const [filter, setFilter] = useState("All");

  const matches = ({ contract }) =>
    filter === "All" || filterGroups[contract] === filter;
  const shown = {
    bots: bots.filter(matches),
    strategies: strategies.filter(matches),
    tools,
  };

  const tabIndex = (id) => resourceTabs.findIndex((item) => item.id === id);

  const openTab = (id) => {
    if (id === tab) return;
    setSlideFrom(tabIndex(id) > tabIndex(tab) ? "right" : "left");
    setTab(id);
  };

  // left and right arrows move between tabs
  const handleKeyDown = (event) => {
    const step = { ArrowRight: 1, ArrowLeft: -1 }[event.key];
    if (!step) return;
    const total = resourceTabs.length;
    const next = resourceTabs[(tabIndex(tab) + step + total) % total].id;
    openTab(next);
    document.getElementById(`tab-${next}`).focus();
  };

  const panelProps = (id) => ({
    id: `panel-${id}`,
    role: "tabpanel",
    "aria-labelledby": `tab-${id}`,
    className: slideFrom
      ? `library__panel library__panel--${slideFrom}`
      : "library__panel",
    hidden: tab !== id,
  });

  const downloadCards = (items, empty) =>
    items.length === 0 ? (
      <p className="library__empty">{empty}</p>
    ) : (
      <ul className="library__grid library__grid--files" role="list">
        {items.map(({ name, contract, fileId }, index) => (
          <ResourceCard
            key={fileId}
            id={toSlug(name)}
            name={name}
            tag={contract}
            index={index}
            isTarget={toSlug(name) === target}
          >
            <a
              className="library__btn"
              href={driveUrl(fileId)}
              aria-label={`Download ${name}`}
            >
              Download
            </a>
          </ResourceCard>
        ))}
      </ul>
    );

  return (
    <div className="library">
      <header className="library__header">
        <h1 className="title library__title">Resources</h1>
        <p className="library__lead">
          Free bots, strategies and tools. Pick one, download it and start
          practising.
        </p>
      </header>

      <div
        className="library__tabs"
        role="tablist"
        aria-label="Resource type"
        onKeyDown={handleKeyDown}
      >
        {resourceTabs.map(({ id, label }) => (
          <button
            type="button"
            role="tab"
            className="library__tab"
            key={id}
            id={`tab-${id}`}
            aria-selected={tab === id}
            aria-controls={`panel-${id}`}
            tabIndex={tab === id ? 0 : -1}
            onClick={() => openTab(id)}
          >
            {label} <span className="library__count">{shown[id].length}</span>
          </button>
        ))}
      </div>

      {tab !== "tools" && (
        <div
          className="library__filters"
          role="group"
          aria-label="Filter by contract type"
        >
          {filters.map((name) => (
            <button
              type="button"
              className="library__filter"
              key={name}
              aria-pressed={filter === name}
              onClick={() => setFilter(name)}
            >
              {name}
            </button>
          ))}
        </div>
      )}
      <p className="library__sr-only" aria-live="polite">
        {shown.bots.length} bots and {shown.strategies.length} strategies match
      </p>

      <div {...panelProps("bots")}>
        <h2 className="library__sr-only">Bots</h2>
        {downloadCards(shown.bots, "No bots for this contract type yet.")}

        <section className="library__load" aria-labelledby="load-title">
          <h2 className="library__heading" id="load-title">
            How to load a bot
          </h2>
          <ol className="library__steps" role="list">
            {botSteps.map((step) => (
              <li className="library__step" key={step}>
                {step}
              </li>
            ))}
          </ol>
        </section>
      </div>

      <div {...panelProps("strategies")}>
        <h2 className="library__sr-only">Strategies</h2>
        <CopyPassword />
        {downloadCards(
          shown.strategies,
          "No strategies for this contract type yet.",
        )}
      </div>

      <div {...panelProps("tools")}>
        <h2 className="library__sr-only">Tools</h2>
        <ul className="library__grid library__grid--tools" role="list">
          {tools.map(({ name, href, description }, index) => (
            <ResourceCard
              key={href}
              id={toSlug(name)}
              name={name}
              index={index}
              isTarget={toSlug(name) === target}
            >
              <p className="library__text">{description}</p>
              <a
                className="library__btn library__btn--solid"
                href={href}
                aria-label={`Open ${name}`}
              >
                Open tool
              </a>
            </ResourceCard>
          ))}
        </ul>
      </div>
    </div>
  );
}

export default Resources;
