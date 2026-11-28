import { useEffect, useRef } from "react";
import type { Language } from "../types/language";

function useScrollReveal() {
  const ref = useRef<HTMLElement | null>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const targets = el.querySelectorAll<HTMLElement>(
      ".reveal, .reveal-left, .reveal-right, .reveal-scale, .heading-underline"
    );
    const observer = new IntersectionObserver(
      (entries) => entries.forEach((e) => { if (e.isIntersecting) e.target.classList.add("visible"); }),
      { threshold: 0.1, rootMargin: "0px 0px -30px 0px" }
    );
    targets.forEach((t) => observer.observe(t));
    return () => observer.disconnect();
  }, []);
  return ref;
}

const ContactSection = ({ language }: { language: Language }) => {
  const sectionRef = useScrollReveal();

  type LocalizedText = { es: string; en: string };
  type ContactMethod = {
    icon: string;
    label: LocalizedText;
    value: string | LocalizedText;
    link: string | LocalizedText;
  };

  const contactMethods: ContactMethod[] = [
    {
      icon: "/imagenes/iconoGmail.png",
      label: { es: "Email", en: "Email" },
      value: "zoyeras.dev@gmail.com",
      link: "mailto:zoyeras.dev@gmail.com",
    },
    {
      icon: "/imagenes/iconoLinkedin-400.webp",
      label: { es: "LinkedIn", en: "LinkedIn" },
      value: "samueldavidloaiza",
      link: { es: "https://www.linkedin.com/in/samueldavidloaiza/", en: "https://www.linkedin.com/in/samueldavidloaiza/?locale=en-US" },
    },
    {
      icon: "/imagenes/iconoTelefono-400.webp",
      label: { es: "Teléfono", en: "Phone" },
      value: { es: "311 261 7910", en: "+57 311 261 7910" },
      link: { es: "tel:3112617910", en: "tel:+573112617910" },
    },
    {
      icon: "/imagenes/iconoHV-400.webp",
      label: { es: "CV", en: "Resume" },
      value: { es: "Descargar", en: "Download" },
      link: { es: "https://cv-kappa-rust.vercel.app/", en: "https://cv-kappa-rust.vercel.app/en" },
    },
  ];

  const copy = {
    es: {
      eyebrow: "El próximo buen proyecto empieza hablando",
      title: "Hagamos que",
      titleHighlight: "pase.",
      subtitle: "¿Tienes una idea, un producto por mejorar o un reto técnico? Estoy a un mensaje de distancia.",
      note: "Disponible para proyectos y colaboraciones",
    },
    en: {
      eyebrow: "The next good project starts with a conversation",
      title: "Let's make it",
      titleHighlight: "happen.",
      subtitle: "Have an idea, a product to improve, or a technical challenge? I'm one message away.",
      note: "Open to projects and collaborations",
    },
  };

  const text = copy[language];

  return (
    <section id="contacto" ref={sectionRef} className="contact-section">
      <div className="contact-container">
        <div className="section-rail section-rail--contact reveal">
          <span>03 / {language === "es" ? "CONTACTO" : "CONTACT"}</span>
          <span>{language === "es" ? "UNA BUENA CONVERSACIÓN LO CAMBIA TODO" : "A GOOD CONVERSATION CHANGES EVERYTHING"}</span>
        </div>

        <div className="contact-grid">
          <div className="contact-copy reveal-left">
            <p className="contact-eyebrow">{text.eyebrow}</p>
            <h2>{text.title}<br /><span>{text.titleHighlight}</span></h2>
            <p className="contact-subtitle">{text.subtitle}</p>
            <div className="contact-availability">
              <span aria-hidden="true" />{text.note}
            </div>
          </div>

          <div className="contact-methods reveal-right">
            {contactMethods.map((method) => {
              const currentLink = typeof method.link === "string" ? method.link : method.link[language];
              const currentValue = typeof method.value === "string" ? method.value : method.value[language];
              const external = currentLink.startsWith("http");

              return (
                <a
                  key={method.label.en}
                  href={currentLink}
                  target={external ? "_blank" : undefined}
                  rel={external ? "noopener noreferrer" : undefined}
                  className="contact-method"
                >
                  <span className="contact-method__icon"><img src={method.icon} alt="" /></span>
                  <span className="contact-method__copy">
                    <span>{method.label[language]}</span>
                    <strong>{currentValue}</strong>
                  </span>
                  <span className="contact-method__arrow" aria-hidden="true">↗</span>
                </a>
              );
            })}
          </div>
        </div>

        <div className="contact-signoff reveal">
          <span>ZOYERAS / SL</span>
          <span>{language === "es" ? "Hecho para resolver cosas reales." : "Built to solve real things."}</span>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;
