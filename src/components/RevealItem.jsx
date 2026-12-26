import useInView from "../hooks/useInView";

function RevealItem({ className, delay = 0, children }) {
  const [ref, isInView] = useInView();

  return (
    <li
      ref={ref}
      className={isInView ? `${className} is-visible` : className}
      style={{ "--delay": `${delay}s` }}
    >
      {children}
    </li>
  );
}

export default RevealItem;