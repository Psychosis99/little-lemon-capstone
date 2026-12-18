import { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';

export const NAV_LINKS = [
  { to: '/', label: 'Home' },
  { to: '/#about', label: 'About' },
  { to: '/menu', label: 'Menu' },
  { to: '/booking', label: 'Reservations' },
  { to: '/order-online', label: 'Order Online' },
  { to: '/login', label: 'Login' },
];

/** Main navigation. Collapses behind a menu button on small screens. */
const Nav = () => {
  const [open, setOpen] = useState(false);

  return (
    <nav className="site-nav" aria-label="Main navigation">
      <button
        type="button"
        className="site-nav__toggle"
        aria-expanded={open}
        aria-controls="site-nav-list"
        aria-label={open ? 'Close menu' : 'Open menu'}
        onClick={() => setOpen((value) => !value)}
      >
        <span aria-hidden="true">{open ? '✕' : '☰'}</span>
      </button>
      <ul id="site-nav-list" className={`site-nav__list${open ? ' is-open' : ''}`}>
        {NAV_LINKS.map(({ to, label }) => (
          <li key={label}>
            {to.includes('#') ? (
              // Links to a section of a page are never shown as the active page.
              <Link to={to} onClick={() => setOpen(false)}>
                {label}
              </Link>
            ) : (
              <NavLink to={to} end={to === '/'} onClick={() => setOpen(false)}>
                {label}
              </NavLink>
            )}
          </li>
        ))}
      </ul>
    </nav>
  );
};

export default Nav;
