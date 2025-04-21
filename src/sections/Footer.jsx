const Footer = () => {
  return (
    <footer className="c-space pt-7 pb-3 border-t border-black-300 flex justify-between items-center flex-wrap gap-5">
      <div className="text-white-500 flex gap-2">
        <p>Terms & Conditions</p>
        <p>|</p>
        <p>Privacy Policy</p>
      </div>

      <div className="flex gap-3">
        <a href="https://github.com/mwlware">
        <div className="social-icon">
          <img src="/assets/github.svg" alt="github" className="w-1/2 h-1/2" />
        </div>
        </a>
        <a href="https://www.linkedin.com/in/brandon-esteven-ni%C3%B1o-quiroga-669a52173/">
        <div className="social-icon">
          <img src="/assets/LinkedIn.png" alt="LinkedIn" className="w-1/2 h-1/2" />
        </div>
        </a>
        <a href="https://www.instagram.com/mwlware.dev/">
        <div className="social-icon">
          <img src="/assets/instagram.svg" alt="instagram" className="w-1/2 h-1/2" />
        </div>  
        </a>
      </div>

      <p className="text-white-500">© Brandon Esteven Niño Quiroga.</p>
    </footer>
  );
};

export default Footer;
