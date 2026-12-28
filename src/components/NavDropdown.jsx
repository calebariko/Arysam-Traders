import { useEffect, useId, useRef, useState } from "react";

// for custom icons
const ICON_PATHS = {
  bars: "M5 20V11M12 20V4M19 20v-6",
  trend: "M4 17l5-6 4 3 7-8M15 6h5v5",
};

// Floats under the button on desktop, expands in place in the phone menu
function NavDropdown({ label, items, onNavigate }) {
  const [isOpen, setIsOpen] = useState(false);
  const itemRef = useRef(null);
  const buttonRef = useRef(null);
  const menuId = useId();

  // Listen while open, removes the listeners on close
  useEffect(() => {
    if (!isOpen) return;

    const handlePointerDown = (event) => {
      if (!itemRef.current.contains(event.target)) setIsOpen(false);
    };

    const handleKeyDown = (event) => {
      if (event.key !== "Escape") return;
      // the first press closes only this list
      event.stopPropagation();
      setIsOpen(false);
      buttonRef.current.focus();
    };

    document.addEventListener("pointerdown", handlePointerDown);
    document.addEventListener("keydown", handleKeyDown, true);

    return () => {
      document.removeEventListener("pointerdown", handlePointerDown);
      document.removeEventListener("keydown", handleKeyDown, true);
    };
  }, [isOpen]);

  // Tabbing past the last link closes the dropdown
  const handleBlur = (event) => {
    const next = event.relatedTarget;
    if (next && !event.currentTarget.contains(next)) setIsOpen(false);
  };

  const handleLinkClick = () => {
    setIsOpen(false);
    onNavigate();
  };

  return (
    <li
      ref={itemRef}
      className={`header__primary-nav-list-item navDropdown${isOpen ? " navDropdown--open" : ""}`}
      onBlur={handleBlur}
    >
      <button
        ref={buttonRef}
        type="button"
        className="navDropdown__button"
        aria-expanded={isOpen}
        aria-controls={menuId}
        onClick={() => setIsOpen((wasOpen) => !wasOpen)}
      >
        {label}
        <svg width="10" height="6" viewBox="0 0 10 6" aria-hidden="true">
          <path d="M1 1l4 4 4-4" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
        </svg>
      </button>
      <ul className="navDropdown__menu" id={menuId} role="list">
        {items.map((item) => (
          <li key={item.href}>
            <a href={item.href} onClick={handleLinkClick}>
              <svg className="navDropdown__icon" width="20" height="20" viewBox="0 0 24 24" aria-hidden="true">
                <path d={ICON_PATHS[item.icon]} fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
              <span>
                <span className="navDropdown__name">{item.label}</span>
                <span className="navDropdown__text">{item.description}</span>
              </span>
            </a>
          </li>
        ))}
      </ul>
    </li>
  );
}

export default NavDropdown;