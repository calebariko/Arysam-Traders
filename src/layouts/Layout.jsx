import { useEffect } from "react";
import { Outlet, useLocation, useNavigationType } from "react-router"
import Navbar from "../components/Navbar"
import Footer from "../components/Footer";

function Layout() {
  const location = useLocation();
  const navigationType = useNavigationType();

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
      <Navbar />
      <main>
        <Outlet />
      </main>
      <Footer />
    </>
  )
}

export default Layout