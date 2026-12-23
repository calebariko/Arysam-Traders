import { Link, Outlet } from "react-router"

Link, Outlet

function Layout() {
  return (
    <>
      <nav>
        <Link to="/">Home</Link> | <Link to="/courses">Courses</Link> |{' '}
        <Link to="/resources">Resources</Link>
      </nav>
      <main>
        <Outlet />
      </main>
    </>
  )
}

export default Layout