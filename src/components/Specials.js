import { Link } from 'react-router-dom';
import greekSalad from '../assets/greek-salad.svg';
import bruschetta from '../assets/bruschetta.svg';
import lemonDessert from '../assets/lemon-dessert.svg';

export const SPECIALS = [
  {
    name: 'Greek Salad',
    price: '$12.99',
    image: greekSalad,
    description:
      'The famous greek salad of crispy lettuce, peppers, olives and our Chicago style feta cheese, garnished with crunchy garlic and rosemary croutons.',
  },
  {
    name: 'Bruschetta',
    price: '$5.99',
    image: bruschetta,
    description:
      'Our Bruschetta is made from grilled bread that has been smeared with garlic and seasoned with salt and olive oil.',
  },
  {
    name: 'Lemon Dessert',
    price: '$5.00',
    image: lemonDessert,
    description:
      "This comes straight from grandma's recipe book, every last ingredient has been sourced and is as authentic as can be imagined.",
  },
];

/** "This week's specials" cards. */
const Specials = () => (
  <section className="specials container" aria-labelledby="specials-title">
    <div className="specials__header">
      <h2 id="specials-title">This week's specials!</h2>
      <Link to="/menu" className="button-primary">
        Online Menu
      </Link>
    </div>
    <div className="specials__grid">
      {SPECIALS.map((dish) => (
        <article key={dish.name} className="card">
          <img src={dish.image} alt={dish.name} className="card__image" width="264" height="185" />
          <div className="card__body">
            <div className="card__header">
              <h3>{dish.name}</h3>
              <p className="card__price">{dish.price}</p>
            </div>
            <p>{dish.description}</p>
            <Link to="/order-online" className="card__link">
              Order a delivery <span aria-hidden="true">🛵</span>
            </Link>
          </div>
        </article>
      ))}
    </div>
  </section>
);

export default Specials;
