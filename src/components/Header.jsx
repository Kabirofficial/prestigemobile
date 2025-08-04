import React from 'react';
import { Link } from 'react-scroll';

const Header = () => {
  return (
    <header className="header">
      <div className="header-logo">
        Prestige Mobile
      </div>
      <nav>
        <ul className="nav-links">
          <li>
            <Link to="home" smooth={true} duration={500} spy={true}>Home</Link>
          </li>
          <li>
            <Link to="brands" smooth={true} duration={500} spy={true}>Brands</Link>
          </li>
          <li>
            <Link to="accessories" smooth={true} duration={500} spy={true}>Accessories</Link>
          </li>
          <li>
            <Link to="about" smooth={true} duration={500} spy={true}>About</Link>
          </li>
          <li>
            <Link to="store" smooth={true} duration={500} spy={true}>Store</Link>
          </li>
          <li>
            <Link to="contact" smooth={true} duration={500} spy={true}>Contact</Link>
          </li>
        </ul>
      </nav>
    </header>
  );
};

export default Header;