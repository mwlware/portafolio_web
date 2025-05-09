// src/components/Navbar.jsx
import { useState, useEffect } from 'react';
import { navLinks } from '../constants/index.js';
import { useTranslation } from 'react-i18next';

const NavItems = ({ onClick = () => {} }) => {
  const { t } = useTranslation();

  return (
    <ul className="nav-ul">
      {navLinks.map((item) => (
        <li key={item.id} className="nav-li">
          <a href={item.href} className="nav-li_a" onClick={onClick}>
            {t(item.nameKey)}
          </a>
        </li>
      ))}
    </ul>
  );
};

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const toggleMenu = () => setIsOpen(!isOpen);
  const closeMenu = () => setIsOpen(false);

  // Cambia fondo del navbar al hacer scroll
  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Cierra menú con tecla Esc
  useEffect(() => {
    const handleEscape = (e) => {
      if (e.key === 'Escape') closeMenu();
    };

    window.addEventListener('keydown', handleEscape);
    return () => window.removeEventListener('keydown', handleEscape);
  }, []);

  return (
    <header className="fixed top-0 left-0 right-0 z-50 c-space">
      <div 
        className={`max-w-7xl mx-auto transition-all duration-300 ${
          scrolled 
            ? 'bg-black-100/95 shadow-lg' 
            : 'bg-black-100/80'
        }`}
      >
        <div className="flex justify-between items-center py-4 sm:py-5 c-space">
          <a 
            href="/" 
            className="text-neutral-400 hover:text-white font-bold text-xl transition-colors"
          >
            Brandon Niño Quiroga
          </a>
          <div className="flex items-center gap-4">
            <button
              onClick={toggleMenu}
              className="text-neutral-400 hover:text-white focus:outline-none sm:hidden flex"
              aria-label="Toggle menu"
            >
              <img 
                src={isOpen ? 'assets/close.svg' : 'assets/menu.svg'} 
                alt="toggle" 
                className="w-6 h-6" 
              />
            </button>
            <nav className="hidden sm:flex">
              <NavItems />
            </nav>
          </div>
        </div>
      </div>

      <div 
        className={`nav-sidebar ${
          isOpen ? 'max-h-screen opacity-100' : 'max-h-0 opacity-0'
        }`} 
        aria-hidden={!isOpen}
      >
        <div className="container-width">
          <nav className="p-5">
            <NavItems onClick={closeMenu} />
          </nav>
        </div>
      </div>
    </header>
  );
};

export default Navbar;
