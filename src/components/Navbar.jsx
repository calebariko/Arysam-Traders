import { useEffect, useRef, useState } from "react";
import { Link, NavLink } from "react-router";
import { navLinks } from "../data/navLinks";
import NavDropdown from "./NavDropdown";

const DESKTOP_QUERY = "(min-width: 768.99px)";

function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const navRef = useRef(null);
  const openButtonRef = useRef(null);
  const closeButtonRef = useRef(null);

  const openMenu = () => setIsMenuOpen(true);
  const closeMenu = () => setIsMenuOpen(false);

  // Slim the header once the page is scrolled
  useEffect(() => {
    // Two thresholds stop flickering when the header changes height
    const handleScroll = () => {
      setIsScrolled((wasScrolled) =>
        wasScrolled ? window.scrollY > 20 : window.scrollY > 80
      );
    };

    handleScroll(); // the page may load already scrolled
    window.addEventListener("scroll", handleScroll, { passive: true });

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // While the mobile menu is open
  useEffect(() => {
    if (!isMenuOpen) return;

    const openButton = openButtonRef.current;
    const desktop = window.matchMedia(DESKTOP_QUERY);

    const handleKeyDown = (event) => {
      if (event.key === "Escape") {
        closeMenu();
        return;
      }

      if (event.key !== "Tab") return;

      const items = navRef.current.querySelectorAll("a, button");
      const first = items[0];
      const last = items[items.length - 1];

      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };

    document.body.style.overflow = "hidden";
    closeButtonRef.current.focus();

    document.addEventListener("keydown", handleKeyDown);
    desktop.addEventListener("change", closeMenu);
    window.addEventListener("popstate", closeMenu); // browser back/forward

    return () => {
      document.body.style.overflow = "";
      document.removeEventListener("keydown", handleKeyDown);
      desktop.removeEventListener("change", closeMenu);
      window.removeEventListener("popstate", closeMenu);
      openButton.focus({ preventScroll: true });
    };
  }, [isMenuOpen]);

  return (
    <header className={`container container--header ${isScrolled ? "is-scrolled" : ""}`} id="header">
      <div className="header flex">
        <Link to="/" className="header__logo flex">
          <span className="header__logo-image">
            <img src="/images/logo.png" alt="" />
          </span>
          <span className="header__logo-name">
            arysam <span className="second-name">traders</span>
          </span>
        </Link>

        <nav
          ref={navRef}
          id="primary-navigation"
          className={`header__primary-nav priNav ${isMenuOpen ? "active" : ""}`}
          aria-label="Primary"
        >
          <button
            ref={closeButtonRef}
            type="button"
            className="header__menu closeMenu"
            aria-label="Close menu"
            onClick={closeMenu}
          >
            <svg width="14" height="15" aria-hidden="true">
              <path
                d="m11.596.782 2.122 2.122L9.12 7.499l4.597 4.597-2.122 2.122L7 9.62l-4.595 4.597-2.122-2.122L4.878 7.5.282 2.904 2.404.782l4.595 4.596L11.596.782Z"
                fill="currentColor"
                fillRule="evenodd"
              />
            </svg>
          </button>

          <ul className="header__primary-nav-list flex" role="list">
            {navLinks.map(({ label, to, isSection, items }) => {
              // entries with items have a dropdown
              if (items) {
                return (
                  <NavDropdown key={label} label={label} items={items} onNavigate={closeMenu} />
                );
              }

              const LinkType = isSection ? Link : NavLink;

              return (
                <li key={label} className="header__primary-nav-list-item">
                  <LinkType to={to} onClick={closeMenu}>
                    {label}
                  </LinkType>
                </li>
              );
            })}
          </ul>
        </nav>

        <button
          ref={openButtonRef}
          type="button"
          className="header__menu openMenu"
          aria-label="Open menu"
          aria-controls="primary-navigation"
          aria-expanded={isMenuOpen}
          onClick={openMenu}
        >
          <svg width="16" height="15" aria-hidden="true">
            <path
              d="M16 12v3H0v-3h16Zm0-6v3H0V6h16Zm0-6v3H0V0h16Z"
              fill="currentColor"
              fillRule="evenodd"
            />
          </svg>
        </button>
      </div>

      <div
        className={`overlay ${isMenuOpen ? "active" : ""}`}
        onClick={closeMenu}
        aria-hidden="true"
      ></div>
    </header>
  );
}

export default Navbar;