const REVIEWS = [
  { name: 'Maria S.', rating: 5, text: 'The best Greek salad in Chicago. Booking a table took less than a minute!' },
  { name: 'James T.', rating: 5, text: 'Warm staff, great lemon dessert and a lovely terrace for our anniversary.' },
  { name: 'Aisha K.', rating: 4, text: 'Authentic flavours with a modern twist. We will definitely be back.' },
  { name: 'Daniel R.', rating: 5, text: 'Our go-to place for family birthdays. The bruschetta is a must.' },
];

/** Customer testimonials with star ratings. */
const Testimonials = () => (
  <section className="testimonials" aria-labelledby="testimonials-title">
    <div className="container">
      <h2 id="testimonials-title">Testimonials</h2>
      <ul className="testimonials__grid">
        {REVIEWS.map((review) => (
          <li key={review.name} className="testimonial">
            <p className="testimonial__rating" aria-label={`Rated ${review.rating} out of 5`}>
              <span aria-hidden="true">
                {'★'.repeat(review.rating)}
                {'☆'.repeat(5 - review.rating)}
              </span>
            </p>
            <div className="testimonial__person">
              <span className="testimonial__avatar" aria-hidden="true">
                {review.name.charAt(0)}
              </span>
              <p className="testimonial__name">{review.name}</p>
            </div>
            <blockquote>
              <p>{review.text}</p>
            </blockquote>
          </li>
        ))}
      </ul>
    </div>
  </section>
);

export default Testimonials;
