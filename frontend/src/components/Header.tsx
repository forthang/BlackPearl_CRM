import React from 'react';
import { Link, NavLink } from 'react-router-dom';

const Header: React.FC = () => {
  return (
    <header className="bg-background text-foreground shadow-md sticky top-0 z-50">
      <div className="container mx-auto flex items-center justify-between p-4">
        <Link to="/" className="text-xl font-bold text-primary">
          Crypto Recovery
        </Link>
        <nav className="space-x-6">
          <NavLink
            to="/"
            end
            className={({ isActive }) =>
              `hover:text-primary transition-colors ${isActive ? 'text-primary' : ''}`
            }
          >
            Главная
          </NavLink>
          <NavLink
            to="/about"
            className={({ isActive }) =>
              `hover:text-primary transition-colors ${isActive ? 'text-primary' : ''}`
            }
          >
            О нас
          </NavLink>
          <NavLink
            to="/team"
            className={({ isActive }) =>
              `hover:text-primary transition-colors ${isActive ? 'text-primary' : ''}`
            }
          >
            Команда
          </NavLink>
          <NavLink
            to="/services"
            className={({ isActive }) =>
              `hover:text-primary transition-colors ${isActive ? 'text-primary' : ''}`
            }
          >
            Услуги
          </NavLink>
        </nav>
      </div>
    </header>
  );
};

export default Header;