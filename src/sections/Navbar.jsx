// src/components/Navbar.jsx
import { useState } from 'react';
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
  const { i18n } = useTranslation();

  const toggleMenu = () => setIsOpen(!isOpen);
  const closeMenu = () => setIsOpen(false);

  const toggleLanguage = () => {
    const newLang = i18n.language === 'en' ? 'es' : 'en';
    i18n.changeLanguage(newLang);
  };

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-black/90">
      <div className="max-w-7xl mx-auto">
        <div className="flex justify-between items-center py-5 mx-auto c-space">
          <a href="/" className="text-neutral-400 font-bold text-xl hover:text-white transition-colors">
            Brandon Niño Quiroga
          </a>

          <div className="flex items-center gap-4">
            <button
              onClick={toggleMenu}
              className="text-neutral-400 hover:text-white focus:outline-none sm:hidden flex"
              aria-label="Toggle menu">
              <img src={isOpen ? 'assets/close.svg' : 'assets/menu.svg'} alt="toggle" className="w-6 h-6" />
            </button>

            <nav className="sm:flex hidden">
              <NavItems />
            </nav>

            <button
              onClick={toggleLanguage}
              className="text-neutral-400 hover:text-white focus:outline-none flex items-center gap-1"
              aria-label="Toggle language">
              <img 
                src={i18n.language === 'en' ? 'assets/spain-flag.png' : 'assets/usa-flag.png'} 
                alt={i18n.language === 'en' ? 'Spanish' : 'English'} 
                className="w-5 h-5" 
              />
              <span>{i18n.language === 'en' ? 'ES' : 'EN'}</span>
            </button>
          </div>
        </div>
      </div>

      <div className={`nav-sidebar ${isOpen ? 'max-h-screen' : 'max-h-0'}`}>
        <nav className="p-5">
          <NavItems onClick={closeMenu} />
        </nav>
      </div>
    </header>
  );
};

export default Navbar;
