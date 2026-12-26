import { useEffect, useRef } from "react";
import { Outlet, useLocation, useNavigationType } from "react-router"
import Navbar from "../components/Navbar"
import Footer from "../components/Footer";
import usePageMeta from "../hooks/usePageMeta";

function Layout() {
  const location = useLocation();
  const navigationType = useNavigationType();
  const mainRef = useRef(null);

  usePageMeta(location.pathname);

  // moves keyboard user past the header, without adding #main to the address
  const skipToContent = (event) => {
    event.preventDefault();
    mainRef.current.focus();
  };

  useEffect(() => {
    if (location.hash) {
      // strips hash from id
      document.getElementById(location.hash.slice(1))?.scrollIntoView();
    } else if (navigationType !== "POP") {
      // let browser restore position
      window.scrollTo(0, 0);
    }

  }, [location, navigationType])

  return (
    <>
      {/* must stay first, so it is the first Tab stop */}
      <a className="skip-link" href="#main-content" onClick={skipToContent}>
        Skip to content
      </a>
      <Navbar />
      {/* id, ref and tabIndex let the skip link focus it */}
      <main id="main-content" ref={mainRef} tabIndex={-1}>
        <Outlet />
      </main>
      <Footer />
    </>
  )
}

export default Layout