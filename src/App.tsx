import { useState, useEffect } from "react";
import Navbar from "./components/Navbar";
import HomePage from "./pages/HomePage";
import ContactSection from "./components/ContactSection";
import { Snowfall } from "./components/ChristmasDecor";
import type { Language } from "./types/language";

function App() {
  const [showScrollTop, setShowScrollTop] = useState(false);
  const [language, setLanguage] = useState<Language>("es");

  useEffect(() => {
    const handleScroll = () => setShowScrollTop(window.scrollY > 400);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    document.documentElement.lang = language === "es" ? "es" : "en";
  }, [language]);

  return (
    <div className="app-shell app-shell--christmas">
      <Snowfall />
      <Navbar language={language} onLanguageChange={setLanguage} />
      <HomePage language={language} />
      <ContactSection language={language} />

      <footer className="site-footer">
        <div className="site-footer__inner">
          <a className="site-footer__brand" href="#inicio" aria-label="Zoyeras, volver al inicio">
            Z<span>.</span>
          </a>
          <span className="site-footer__copy">© {new Date().getFullYear()} Samuel Loaiza · Colombia</span>
          <span className="site-footer__note">
            {language === "es" ? "Felices fiestas · hecho para resolver cosas reales." : "Happy holidays · built to solve real things."}
          </span>
        </div>
      </footer>

      <div className="floating-actions">
        <a
          className="floating-whatsapp"
          href={
            language === "es"
              ? "https://api.whatsapp.com/send?phone=573112617910&text=Hola%20Samuel,%20me%20gustaría%20contactarte%20para%20hablar%20sobre%20tu%20portafolio."
              : "https://api.whatsapp.com/send?phone=573112617910&text=Hi%20Samuel,%20I%20would%20like%20to%20contact%20you%20about%20your%20portfolio."
          }
          target="_blank"
          rel="noopener noreferrer"
          aria-label="WhatsApp"
        >
          <img src="/imagenes/iconoWhatsapp-400.webp" alt="" />
        </a>

        <button
          className={`floating-top ${showScrollTop ? "is-visible" : ""}`}
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          aria-label={language === "es" ? "Volver arriba" : "Back to top"}
        >
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
            <path strokeLinecap="round" strokeLinejoin="round" d="m5 15 7-7 7 7" />
          </svg>
        </button>
      </div>
    </div>
  );
}

export default App;
