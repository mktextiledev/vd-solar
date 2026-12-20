import { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { Menu, Phone, X } from 'lucide-react';
import '../assets/styles/header.css';

const NAV_ITEMS = [
  { to: '/', label: 'Home', end: true },
  { to: '/about', label: 'About Us' },
  { to: '/services', label: 'Services' },
  { to: '/contact', label: 'Contact' },
];

function Header() {
  const [menuOpen, setMenuOpen] = useState(false);

  const closeMenu = () => setMenuOpen(false);

  return (
    <header className="site-header">
      <div className="container header-inner">
        <Link to="/" className="brand-logo" onClick={closeMenu}>
          <img
            src="/images/vd-solar-logo.png"
            alt="VD SOLAR – Energy That Never Ends"
            className="brand-logo-img"
          />
        </Link>

        <nav className="nav-desktop" aria-label="Primary navigation">
          {NAV_ITEMS.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.end}
              className={({ isActive }) =>
                isActive ? 'nav-link active' : 'nav-link'
              }
            >
              {item.label}
            </NavLink>
          ))}
        </nav>

        <div className="header-cta">
          <a href="tel:7038164285" className="btn btn-blue">
            <Phone size={15} />
            Call Now: 7038164285
          </a>
        </div>

        <div className="mobile-actions">
          <a
            href="tel:7038164285"
            className="btn btn-blue mobile-call-btn"
            aria-label="Call Now: 7038164285"
          >
            <Phone size={15} />
            <span>Call Now</span>
          </a>
          <button
            type="button"
            className="menu-toggle"
            aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((prev) => !prev)}
          >
            {menuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>

      <nav
        className={`nav-mobile ${menuOpen ? 'open' : ''}`}
        aria-label="Mobile navigation"
      >
        <div className="nav-mobile-inner">
        <div className="nav-mobile-list">
          {NAV_ITEMS.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.end}
              onClick={closeMenu}
              className={({ isActive }) =>
                isActive ? 'nav-mobile-link active' : 'nav-mobile-link'
              }
            >
              {item.label}
            </NavLink>
          ))}
        </div>
        <a href="tel:7038164285" className="btn btn-blue btn-full" onClick={closeMenu}>
          <Phone size={15} />
          Call Now: 7038164285
        </a>
        </div>
      </nav>
    </header>
  );
}

export default Header;
