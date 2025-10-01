import React from 'react';
import { Link, NavLink } from 'react-router-dom';

const Header: React.FC = () => {
  return (
    <header className="bg-background text-foreground shadow-md sticky top-0 z-50">
      <div className="container mx-auto flex items-center justify-between p-4">
        <Link to="/" className="text-2xl font-extrabold font-display text-primary">
          Crypto Justice
        </Link>
        <nav className="space-x-6 uppercase text-sm font-medium tracking-wide">
          <NavLink
            to="/"
            end
            className={({ isActive }) =>
              `hover:text-primary transition-colors ${isActive ? 'text-primary' : ''}`
            }
          >
            Home
          </NavLink>
          <NavLink
            to="/about"
            className={({ isActive }) =>
              `hover:text-primary transition-colors ${isActive ? 'text-primary' : ''}`
            }
          >
            About
          </NavLink>
          <NavLink
            to="/team"
            className={({ isActive }) =>
              `hover:text-primary transition-colors ${isActive ? 'text-primary' : ''}`
            }
          >
            Team
          </NavLink>
          <NavLink
            to="/services"
            className={({ isActive }) =>
              `hover:text-primary transition-colors ${isActive ? 'text-primary' : ''}`
            }
          >
            Services
          </NavLink>
          <NavLink
            to="/testimonials"
            className={({ isActive }) =>
              `hover:text-primary transition-colors ${isActive ? 'text-primary' : ''}`
            }
          >
            Testimonials
          </NavLink>
        </nav>
      </div>
    </header>
  );
};

export default Header;