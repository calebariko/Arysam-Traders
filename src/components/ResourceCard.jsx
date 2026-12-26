import useInView from "../hooks/useInView";

// One card that fades up the first time it is seen
function ResourceCard({ id, name, tag, index, isTarget, children }) {
  const [ref, isInView] = useInView();
  const classes = [
    "library__card",
    isInView && "is-visible",
    isTarget && "is-target",
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <li
      ref={ref}
      id={id}
      className={classes}
      // cards in the same row appear one after the other
      style={{ "--delay": `${(index % 3) * 0.08}s` }}
    >
      {tag && <p className="library__tag">{tag}</p>}
      <h3 className="library__name">{name}</h3>
      {children}
    </li>
  );
}

export default ResourceCard;