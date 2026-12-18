import { Link } from 'react-router-dom';
import logo from '../assets/logo-footer.svg';
import { NAV_LINKS } from './Nav';

/** Site footer: logo, sitemap, contact details and social links. */
const Footer = () => (
  <footer className="site-footer">
    <div className="container site-footer__inner">
      <img src={logo} alt="Little Lemon" className="site-footer__logo" width="90" height="140" />

      <nav aria-label="Footer navigation">
        <h2 className="site-footer__title">Doormat Navigation</h2>
        <ul>
          {NAV_LINKS.map(({ to, label }) => (
            <li key={label}>
              <Link to={to}>{label}</Link>
            </li>
          ))}
        </ul>
      </nav>

      <address>
        <h2 className="site-footer__title">Contact</h2>
        <p>678 Lemon Street, Chicago, IL 60601</p>
        <p>
          <a href="tel:+13125550198">(312) 555-0198</a>
        </p>
        <p>
          <a href="mailto:hello@littlelemon.example">hello@littlelemon.example</a>
        </p>
      </address>

      <section aria-labelledby="footer-social">
        <h2 id="footer-social" className="site-footer__title">
          Social Media Links
        </h2>
        <ul>
          <li>
            <a href="https://www.facebook.com" target="_blank" rel="noopener noreferrer">
              Facebook<span className="visually-hidden"> (opens in a new tab)</span>
            </a>
          </li>
          <li>
            <a href="https://www.instagram.com" target="_blank" rel="noopener noreferrer">
              Instagram<span className="visually-hidden"> (opens in a new tab)</span>
            </a>
          </li>
          <li>
            <a href="https://x.com" target="_blank" rel="noopener noreferrer">
              X (Twitter)<span className="visually-hidden"> (opens in a new tab)</span>
            </a>
          </li>
        </ul>
      </section>
    </div>
    <p className="site-footer__copy">© {new Date().getFullYear()} Little Lemon. All rights reserved.</p>
  </footer>
);

export default Footer;
