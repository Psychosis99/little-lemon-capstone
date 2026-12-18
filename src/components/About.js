import chefsA from '../assets/chefs-a.svg';
import chefsB from '../assets/chefs-b.svg';

/** About section: the story of the restaurant and its owners. */
const About = () => (
  <section id="about" className="about container" aria-labelledby="about-title">
    <div className="about__text">
      <h2 id="about-title">Little Lemon</h2>
      <p className="about__subtitle">Chicago</p>
      <p>
        Little Lemon is owned by two Italian brothers, Mario and Adrian, who moved to the United States to pursue
        their shared dream of owning a restaurant.
      </p>
      <p>
        To craft the menu, Mario relies on family recipes and his experience as a chef in Italy. Adrian does all the
        marketing for the restaurant and led the effort to expand the menu beyond classic Italian to incorporate
        additional cuisines from the Mediterranean region.
      </p>
    </div>
    <div className="about__images">
      <img src={chefsA} alt="Mario and Adrian in the kitchen" width="272" height="338" />
      <img src={chefsB} alt="The Little Lemon dining room" width="272" height="338" />
    </div>
  </section>
);

export default About;
