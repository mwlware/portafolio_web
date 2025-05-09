// src/components/LanguageToggle.jsx
import { useTranslation } from 'react-i18next';
import { useMediaQuery } from 'react-responsive';

const LanguageToggle = () => {
  const { i18n } = useTranslation();
  const isSmall = useMediaQuery({ maxWidth: 440 });
  const isMobile = useMediaQuery({ maxWidth: 768 });

  const toggleLanguage = () => {
    const newLang = i18n.language === 'en' ? 'es' : 'en';
    i18n.changeLanguage(newLang);
  };

  return (
    <div
      className={`fixed ${isMobile ? 'bottom-4 left-4' : 'bottom-6 left-6'} z-50 transition-all duration-300 translate-y-0 opacity-100 flex flex-row gap-2`}
    >
      <button
        onClick={toggleLanguage}
        className={`
          bg-black-300 text-neutral-400 hover:text-white 
          ${isSmall ? 'p-1.5' : 'p-2'} 
          rounded-full flex items-center gap-1.5 sm:gap-2
          shadow-lg backdrop-blur-sm 
          transition-all active:scale-95 hover:bg-black-200
          border border-black-200
        `}
        aria-label="Toggle language"
      >
        <img
          src={i18n.language === 'en' ? 'assets/spain-flag.png' : 'assets/usa-flag.png'}
          alt={i18n.language === 'en' ? 'Spanish' : 'English'}
          className={`${isSmall ? 'w-5 h-5' : 'w-6 h-6'}`}
        />
        <span className={`font-medium ${isSmall ? 'text-sm' : ''}`}>
          {i18n.language === 'en' ? 'ES' : 'EN'}
        </span>
      </button>
    </div>
  );
};

export default LanguageToggle;