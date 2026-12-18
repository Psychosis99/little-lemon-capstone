import { Link } from 'react-router-dom';
import Nav from './Nav';
import logo from '../assets/logo.svg';

/** Site header: logo linking home, plus the main navigation. */
const Header = () => (
  <header className="site-header">
    <div className="container site-header__inner">
      <Link to="/" aria-label="Little Lemon home page">
        <img src={logo} alt="Little Lemon logo" className="site-header__logo" width="180" height="48" />
      </Link>
      <Nav />
    </div>
  </header>
);

export default Header;
