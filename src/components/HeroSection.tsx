import type { Language } from "../types/language";
import { ChristmasLights, ChristmasTree, SantaHat } from "./ChristmasDecor";

const HeroSection = ({ language }: { language: Language }) => {
  const copy = {
    es: {
      badge: "Disponible para nuevos proyectos",
      christmas: "Edición Navidad · 2026",
      role: "Desarrollador fullstack · .NET + React",
      subtitle: "Diseño y construyo productos digitales de punta a punta: del modelo de datos a la última interacción.",
      projects: "Explorar trabajo",
      contact: "Hablemos",
      scroll: "Desliza para explorar",
      location: "Bogotá, Colombia",
      label: "Portafolio personal · 2026",
      portrait: "Retrato de Samuel Loaiza",
      years: "AÑOS CONSTRUYENDO",
    },
    en: {
      badge: "Available for new projects",
      christmas: "Christmas Edition · 2026",
      role: "Full-stack developer · .NET + React",
      subtitle: "I design and build digital products end to end: from the data model to the final interaction.",
      projects: "Explore my work",
      contact: "Let's talk",
      scroll: "Scroll to explore",
      location: "Bogotá, Colombia",
      label: "Personal portfolio · 2026",
      portrait: "Portrait of Samuel Loaiza",
      years: "YEARS BUILDING",
    },
  };

  const t = copy[language];

  return (
    <section id="inicio" className="hero-section">
      <div className="hero-grid" aria-hidden="true" />
      <ChristmasLights />
      <div className="hero-container">
        <div className="hero-topline hero-enter hero-enter--1">
          <span>{t.label}</span>
          <span>{t.location}<i aria-hidden="true">↗</i></span>
        </div>

        <div className="hero-main">
          <div className="hero-copy">
            <div className="hero-badges hero-enter hero-enter--2">
              <p className="festive-chip"><span aria-hidden="true">✦</span>{t.christmas}</p>
              <p className="availability"><span aria-hidden="true" />{t.badge}</p>
            </div>
            <h1 className="hero-title hero-enter hero-enter--3">
              <span>Samuel</span>
              <span className="hero-title__outline">Loaiza<span className="hero-title__period">.</span></span>
            </h1>
            <div className="hero-role hero-enter hero-enter--4">
              <span>01 / 03</span>
              <p>{t.role}</p>
            </div>
            <p className="hero-subtitle hero-enter hero-enter--5">{t.subtitle}</p>
            <div className="hero-actions hero-enter hero-enter--6">
              <a className="button button--ink" href="#proyectos">
                {t.projects}<span aria-hidden="true">↘</span>
              </a>
              <a className="button button--outline" href="#contacto">
                {t.contact}<span aria-hidden="true">↗</span>
              </a>
            </div>
          </div>

          <div className="hero-visual hero-enter hero-enter--4">
            <div className="hero-visual__plate" aria-hidden="true" />
            <ChristmasTree />
            <div className="hero-visual__cross hero-visual__cross--one" aria-hidden="true">+</div>
            <div className="hero-visual__cross hero-visual__cross--two" aria-hidden="true">+</div>
            <div className="hero-photo-frame">
              <img src="/imagenes/fotoMia-800.webp" alt={t.portrait} fetchPriority="high" />
            </div>
            <SantaHat />
            <div className="hero-photo-caption">
              <span>SL / 001</span>
              <span>{language === "es" ? "Ingeniería de producto" : "Product engineering"}</span>
            </div>
            <div className="hero-years-stamp">
              <strong>2<span>+</span></strong>
              <span>{t.years}</span>
            </div>
            <span className="hero-vertical-note" aria-hidden="true">BUILD · SHIP · IMPROVE</span>
          </div>
        </div>

        <div className="hero-bottom">
          <div className="hero-bottom__label">
            <span className="hero-bottom__spark" aria-hidden="true">✳</span>
            <span>{language === "es" ? "Productos digitales, de la idea al despliegue." : "Digital products, from first sketch to deployment."}</span>
          </div>
          <a href="#sobremi" className="hero-scroll">
            {t.scroll}<span aria-hidden="true">↓</span>
          </a>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
