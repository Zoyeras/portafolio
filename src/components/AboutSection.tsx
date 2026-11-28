import { useEffect, useRef } from "react";
import { portfolioProjects } from "../data/portfolioProjects";
import type { Language } from "../types/language";

function useScrollReveal() {
  const ref = useRef<HTMLElement | null>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const targets = el.querySelectorAll<HTMLElement>(
      ".reveal, .reveal-left, .reveal-right, .reveal-scale, .heading-underline",
    );
    const observer = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => {
          if (e.isIntersecting) e.target.classList.add("visible");
        }),
      { threshold: 0.1, rootMargin: "0px 0px -40px 0px" },
    );
    targets.forEach((t) => observer.observe(t));
    return () => observer.disconnect();
  }, []);
  return ref;
}

const AboutSection = ({ language }: { language: Language }) => {
  const sectionRef = useScrollReveal();

  const skillGroups = [
    {
      category: "Backend",
      icon: "01",
      skills: ["C#", ".NET Core", "Entity Framework", "PostgreSQL"],
    },
    {
      category: "Frontend",
      icon: "02",
      skills: ["React", "TypeScript", "Tailwind CSS", "Vite"],
    },
    {
      category: language === "es" ? "Herramientas" : "Tooling",
      icon: "03",
      skills: ["Docker", "Arch Linux", "JetBrains", "Git"],
    },
  ];

  const copy = {
    es: {
      eyebrow: "Un perfil, varias capas",
      title: "Diseño con",
      titleHighlight: "intención.",
      summary:
        "Me interesa el producto completo: entender el problema, diseñar el sistema y pulir la experiencia.",
      aboutText:
        "Desarrollador fullstack enfocado en el ecosistema .NET y React. Construyo APIs limpias y arquitecturas bien pensadas. Me motivan los problemas técnicos complejos — si algo no lo sé, lo investigo y lo aprendo. Trabajo nativo en Linux (Arch) con herramientas profesionales y Docker.",
      skillsTitle: "Herramientas de trabajo",
      focusTitle: "Mi forma de trabajar",
      focusText:
        "Soluciones escalables con código limpio. Aplicaciones que resuelven problemas reales con interfaces intuitivas.",
      chips: [
        "Diseño Responsive",
        "Rendimiento",
        "Arquitectura Limpia",
        "APIs REST",
      ],
      stats: [
        { value: "2+", label: "Años creando" },
        {
          value: String(portfolioProjects.length).padStart(2, "0"),
          label: "Proyectos",
        },
        { value: "E2E", label: "Visión integral" },
      ],
    },
    en: {
      eyebrow: "One profile, many layers",
      title: "Built with",
      titleHighlight: "intention.",
      summary:
        "I care about the whole product: understanding the problem, shaping the system, and refining the experience.",
      aboutText:
        "Fullstack developer focused on the .NET ecosystem and React. I build clean APIs and well-designed architectures. Complex technical problems motivate me — if I don't know something, I research and learn it quickly. I work natively in Linux (Arch) with professional tools and Docker.",
      skillsTitle: "Tools of the trade",
      focusTitle: "How I work",
      focusText:
        "Scalable solutions with clean code. Applications that solve real problems through intuitive interfaces.",
      chips: [
        "Responsive Design",
        "Performance",
        "Clean Architecture",
        "REST APIs",
      ],
      stats: [
        { value: "2+", label: "Years building" },
        {
          value: String(portfolioProjects.length).padStart(2, "0"),
          label: "Projects",
        },
        { value: "E2E", label: "Product thinking" },
      ],
    },
  };

  const text = copy[language];

  return (
    <section id="sobremi" ref={sectionRef} className="about-section">
      <div className="about-container">
        <div className="section-rail reveal">
          <span>01 / {language === "es" ? "EL PERFIL" : "THE PROFILE"}</span>
          <span>{language === "es" ? "PERSONAS · PRODUCTO · CÓDIGO" : "PEOPLE · PRODUCT · CODE"}</span>
        </div>

        <div className="about-grid">
          <div className="about-intro reveal-left">
            <p className="section-eyebrow">{text.eyebrow}</p>
            <h2 className="about-title">
              {text.title}<br />
              <span>{text.titleHighlight}</span>
            </h2>
            <p className="about-summary">{text.summary}</p>
            <p className="about-bio">{text.aboutText}</p>

            <div className="about-stats">
              {text.stats.map((stat, index) => (
                <div className="about-stat" key={stat.label}>
                  <span className="about-stat__index">0{index + 1}</span>
                  <strong>{stat.value}</strong>
                  <span>{stat.label}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="about-details">
            <article className="approach-card reveal-right delay-100">
              <div className="card-rail">
                <span>02 / {language === "es" ? "ENFOQUE" : "APPROACH"}</span>
                <span aria-hidden="true">↗</span>
              </div>
              <h3>{text.focusTitle}</h3>
              <p>{text.focusText}</p>
              <div className="approach-tags">
                {text.chips.map((item) => <span key={item}>{item}</span>)}
              </div>
            </article>

            <article className="stack-card reveal-right delay-200">
              <div className="stack-card__heading">
                <h3>{text.skillsTitle}</h3>
                <span>STACK / 2026</span>
              </div>
              <div className="skill-groups">
                {skillGroups.map((group) => (
                  <div className="skill-row" key={group.category}>
                    <div className="skill-row__label">
                      <span>{group.icon}</span>{group.category}
                    </div>
                    <div className="skill-row__items">
                      {group.skills.map((skill) => <span key={skill}>{skill}</span>)}
                    </div>
                  </div>
                ))}
              </div>
            </article>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
