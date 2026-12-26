import { Link } from "react-router";

function NotFound() {
  return (
    <section className="not-found" aria-labelledby="not-found-title">
      <p className="not-found__code">Error 404</p>
      <h1 className="title not-found__title" id="not-found-title">
        Page not found
      </h1>
      <p className="not-found__text">
        The page may have moved, or the address has a typing mistake.
      </p>
      <div className="not-found__actions">
        <Link to="/" className="not-found__btn not-found__btn--solid">
          Go to Home
        </Link>
        <Link to="/resources" className="not-found__btn">
          Free resources
        </Link>
      </div>
    </section>
  );
}

export default NotFound;
