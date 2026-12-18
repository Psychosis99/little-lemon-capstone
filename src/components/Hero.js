import { Link } from 'react-router-dom';
import heroImage from '../assets/hero.svg';

/** Hero / call-to-action section shown at the top of the home page. */
const Hero = () => (
  <section className="hero" aria-labelledby="hero-title">
    <div className="container hero__inner">
      <div className="hero__text">
        <h1 id="hero-title">Little Lemon</h1>
        <p className="hero__subtitle">Chicago</p>
        <p>
          We are a family owned Mediterranean restaurant, focused on traditional recipes served with a modern
          twist.
        </p>
        <Link to="/booking" className="button-primary">
          Reserve a Table
        </Link>
      </div>
      <img
        className="hero__image"
        src={heroImage}
        alt="A plate of bruschetta served at Little Lemon"
        width="375"
        height="420"
      />
    </div>
  </section>
);

export default Hero;
