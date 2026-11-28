import { useState, useEffect, type MouseEvent } from "react";
import type { Language } from "../types/language";

const NAV_ITEMS = [
  { id: "sobremi", label: { es: "Perfil", en: "About" } },
  { id: "proyectos", label: { es: "Trabajo", en: "Work" } },
  { id: "contacto", label: { es: "Contacto", en: "Contact" } },
];

const Navbar = ({
  language,
  onLanguageChange,
}: {
  language: Language;
  onLanguageChange: (value: Language) => void;
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("");
  const [scrolled, setScrolled] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);

  useEffect(() => {
    const sectionIds = NAV_ITEMS.map((i) => i.id);

    const handleScroll = () => {
      const sy = window.scrollY;
      const docH = document.documentElement.scrollHeight - window.innerHeight;
      setScrollProgress(docH > 0 ? (sy / docH) * 100 : 0);
      setScrolled(sy > 20);

      if (sy < window.innerHeight * 0.55) {
        setActiveSection("");
        return;
      }

      const ref = window.innerHeight * 0.35;
      let current = "";
      let minDist = Infinity;
      sectionIds.forEach((id) => {
        const el = document.getElementById(id);
        if (!el) return;
        const r = el.getBoundingClientRect();
        if (r.bottom <= 0 || r.top >= window.innerHeight) return;
        const dist = Math.abs(r.top + r.height / 2 - ref);
        if (dist < minDist) { minDist = dist; current = id; }
      });
      setActiveSection(current);
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    window.addEventListener("resize", handleScroll);
    return () => {
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("resize", handleScroll);
    };
  }, []);

  const handleNavClick = (e: MouseEvent<HTMLAnchorElement>, id: string) => {
    e.preventDefault();
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" });
    setIsOpen(false);
  };

  return (
    <nav className={`site-nav ${scrolled ? "site-nav--scrolled" : ""}`}>
      <div
        className="site-nav__progress"
        style={{ width: `${scrollProgress}%` }}
      />
      <div className="site-nav__inner">
        <a
          href="#inicio"
          className="site-brand"
          onClick={(e) => { e.preventDefault(); window.scrollTo({ top: 0, behavior: "smooth" }); }}
        >
          <span className="site-brand__mark">Z<span>.</span></span>
          <span className="site-brand__name">ZOYERAS<small>Samuel Loaiza</small></span>
        </a>

        <div className="site-nav__desktop">
          <ul className="site-nav__links">
            {NAV_ITEMS.map((item) => (
              <li key={item.id}>
                <a
                  href={`#${item.id}`}
                  onClick={(e) => handleNavClick(e, item.id)}
                  className={`site-nav__link ${
                    activeSection === item.id
                      ? "is-active"
                      : ""
                  }`}
                >
                  {item.label[language]}
                </a>
              </li>
            ))}
          </ul>

          <button
            onClick={() => onLanguageChange(language === "es" ? "en" : "es")}
            className="site-nav__language"
            aria-label={language === "es" ? "EN: cambiar a inglés" : "ES: switch to Spanish"}
          >
            {language === "es" ? "EN" : "ES"}
          </button>
          <a className="site-nav__cta" href="#contacto">
            {language === "es" ? "Hablemos" : "Let's talk"}<span aria-hidden="true">↗</span>
          </a>
        </div>

        <button
          className="site-nav__toggle"
          onClick={() => setIsOpen(!isOpen)}
          aria-label={isOpen ? (language === "es" ? "Cerrar menú" : "Close menu") : (language === "es" ? "Abrir menú" : "Open menu")}
          aria-expanded={isOpen}
          aria-controls="mobile-navigation"
        >
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" aria-hidden="true">
            {isOpen
              ? <path strokeLinecap="round" strokeLinejoin="round" d="m6 6 12 12M18 6 6 18" />
              : <path strokeLinecap="round" strokeLinejoin="round" d="M3 7h18M3 12h12M3 17h18" />
            }
          </svg>
        </button>
      </div>

      <div className="site-nav__mobile" id="mobile-navigation" hidden={!isOpen}>
        <div className="site-nav__mobile-top">
          <button
            className="site-nav__language"
            onClick={() => onLanguageChange(language === "es" ? "en" : "es")}
          >
            {language === "es" ? "English" : "Español"}<span aria-hidden="true">↗</span>
          </button>
        </div>
        <ul className="site-nav__mobile-links">
          {NAV_ITEMS.map((item, index) => (
            <li key={item.id}>
              <a
                href={`#${item.id}`}
                onClick={(e) => handleNavClick(e, item.id)}
                className={`site-nav__mobile-link ${activeSection === item.id ? "is-active" : ""}`}
              >
                <span className="site-nav__mobile-number">0{index + 1}</span>
                {item.label[language]}
                <span className="site-nav__mobile-arrow" aria-hidden="true">↗</span>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </nav>
  );
};

export default Navbar;
