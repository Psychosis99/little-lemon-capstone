import { Link } from 'react-router-dom';

/** Simple page for sections that are outside the scope of this capstone. */
const PlaceholderPage = ({ title }) => (
  <section className="placeholder container" aria-labelledby="placeholder-title">
    <h1 id="placeholder-title">{title}</h1>
    <p>This page is coming soon. In the meantime, you can reserve a table online.</p>
    <Link to="/booking" className="button-primary">
      Reserve a Table
    </Link>
  </section>
);

export default PlaceholderPage;
