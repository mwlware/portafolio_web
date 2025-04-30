import { useTranslation } from 'react-i18next';

const LanguageToggle = () => {
  const { i18n } = useTranslation();

  const toggleLanguage = () => {
    const newLang = i18n.language === 'en' ? 'es' : 'en';
    i18n.changeLanguage(newLang);
  };

  return (
    <div className="fixed bottom-6 right-6 z-50">
      <button
        onClick={toggleLanguage}
        className="bg-black/70 text-neutral-400 hover:text-white p-2 rounded-full flex items-center gap-2 shadow-lg transition-all hover:scale-105"
        aria-label="Toggle language"
      >
        <img 
          src={i18n.language === 'en' ? 'assets/spain-flag.png' : 'assets/usa-flag.png'} 
          alt={i18n.language === 'en' ? 'Spanish' : 'English'} 
          className="w-6 h-6" 
        />
        <span className="font-medium">{i18n.language === 'en' ? 'ES' : 'EN'}</span>
      </button>
    </div>
  );
};

export default LanguageToggle;