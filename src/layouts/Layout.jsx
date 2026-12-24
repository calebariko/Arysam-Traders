import { Outlet, useLocation } from "react-router"
import Navbar from "../components/Navbar"
import { useEffect } from "react";

function Layout() {
  const location = useLocation();

  useEffect(() => {
    if (!location.hash) return

    document.getElementById(location.hash.slice(1))?.scrollIntoView()
  }, [location])
  
  return (
    <>
      <Navbar />
      <main>
        <Outlet />
      </main>
    </>
  )
}

export default Layout