import { Link } from 'react-router-dom';

/** 404 page for unknown routes. */
const NotFound = () => (
  <section className="placeholder container" aria-labelledby="not-found-title">
    <h1 id="not-found-title">Page not found</h1>
    <p>Sorry, we couldn't find that page.</p>
    <Link to="/" className="button-primary">
      Back to Home
    </Link>
  </section>
);

export default NotFound;
