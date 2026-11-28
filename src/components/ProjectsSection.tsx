import { useState, useEffect, useRef } from "react";
import ProjectCard from "./ProjectCard";
import {
  portfolioProjects,
  type PortfolioProject,
} from "../data/portfolioProjects";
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
      { threshold: 0.1, rootMargin: "0px 0px -30px 0px" },
    );
    targets.forEach((t) => observer.observe(t));
    return () => observer.disconnect();
  }, []);
  return ref;
}

function useLockBody(active: boolean) {
  useEffect(() => {
    document.body.style.overflow = active ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [active]);
}

const ProjectsSection = ({ language }: { language: Language }) => {
  const [selectedProject, setSelectedProject] = useState<number | null>(null);
  const sectionRef = useScrollReveal() as React.RefObject<HTMLElement>;
  useLockBody(selectedProject !== null);

  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if (e.key === "Escape") setSelectedProject(null);
    };
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, []);

  const copy = {
    es: {
      eyebrow: "Trabajo Reciente",
      title: "Ideas hechas",
      titleHighlight: "reales.",
      subtitle:
        "Productos, sistemas y experiencias digitales creadas para resolver problemas de verdad.",
      featured: "Proyecto destacado",
      close: "Cerrar",
      viewDemo: "Ver Demo",
      viewFrontend: "Ver Frontend",
      viewBackend: "Ver Backend",
      viewGuide: "Ver Guía",
      viewDetails: "Ver detalles",
    },
    en: {
      eyebrow: "Selected work",
      title: "Ideas made",
      titleHighlight: "real.",
      subtitle:
        "Products, systems, and digital experiences built to solve real problems.",
      featured: "Featured project",
      close: "Close",
      viewDemo: "View Demo",
      viewFrontend: "View Frontend",
      viewBackend: "View Backend",
      viewGuide: "View Guide",
      viewDetails: "View details",
    },
  };

  const projects = portfolioProjects;
  const text = copy[language];
  const liveProjectIndex = projects.findIndex((project) => project.demoUrl);
  const featuredIndex = liveProjectIndex >= 0 ? liveProjectIndex : 0;
  const featuredProject = projects[featuredIndex]!;
  const otherProjects = projects
    .map((project, index) => ({ project, index }))
    .filter(({ index }) => index !== featuredIndex);
  const proj = selectedProject !== null ? projects[selectedProject] : null;

  type Variant = "primary" | "secondary" | "ghost";
  type LinkBtn = { href: string; label: string; variant: Variant };

  const getLinks = (p: PortfolioProject): LinkBtn[] => {
    const links: LinkBtn[] = [];
    if (p.demoUrl && p.demoUrl !== "#")
      links.push({ href: p.demoUrl, label: text.viewDemo, variant: "primary" });
    if (p.frontendRepoUrl)
      links.push({
        href: p.frontendRepoUrl,
        label: text.viewFrontend,
        variant: "secondary",
      });
    if (p.backendRepoUrl)
      links.push({
        href: p.backendRepoUrl,
        label: text.viewBackend,
        variant: "secondary",
      });
    if (p.guideUrl)
      links.push({ href: p.guideUrl, label: text.viewGuide, variant: "ghost" });
    return links;
  };

  const btnStyle: Record<Variant, string> = {
    primary: "modal-link--primary",
    secondary: "modal-link--secondary",
    ghost: "modal-link--ghost",
  };

  const projectLinks = proj ? getLinks(proj) : [];

  return (
    <section id="proyectos" ref={sectionRef as React.RefObject<HTMLElement>} className="projects-section">
      <div className="projects-container">
        <div className="section-rail section-rail--inverse reveal">
          <span>02 / {text.eyebrow}</span>
          <span>{String(projects.length).padStart(2, "0")} {language === "es" ? "PROYECTOS" : "PROJECTS"}</span>
        </div>

        <div className="projects-heading reveal">
          <div>
            <p className="section-eyebrow">{language === "es" ? "Trabajo seleccionado" : "Selected work"}</p>
            <h2>{text.title}<br /><span>{text.titleHighlight}</span></h2>
          </div>
          <p>{text.subtitle}</p>
        </div>

        <div className="featured-project-wrap reveal-scale">
          <ProjectCard
            title={featuredProject.title[language]}
            description={featuredProject.description[language]}
            image={featuredProject.image}
            technologies={featuredProject.technologies}
            language={language}
            number="01"
            featured
            featuredLabel={text.featured}
            detailsLabel={text.viewDetails}
            onClick={() => setSelectedProject(featuredIndex)}
          />
        </div>

        <div className="projects-grid">
          {otherProjects.map(({ project, index }, order) => (
            <div className="reveal-scale" key={project.title.es}>
              <ProjectCard
                title={project.title[language]}
                description={project.description[language]}
                image={project.image}
                technologies={project.technologies}
                language={language}
                number={String(order + 2).padStart(2, "0")}
                featured={false}
                featuredLabel={text.featured}
                detailsLabel={text.viewDetails}
                onClick={() => setSelectedProject(index)}
              />
            </div>
          ))}
        </div>
      </div>

      {proj !== null && selectedProject !== null && (
        <div
          className="project-modal-backdrop"
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) setSelectedProject(null);
          }}
        >
          <div
            className="project-modal modal-animate"
            role="dialog"
            aria-modal="true"
            aria-labelledby="project-modal-title"
          >
            <div className="project-modal__media">
              <img src={proj.image} alt={proj.title[language]} />
              <div className="project-modal__image-shade" />
              <div className="project-modal__title">
                <p>{language === "es" ? "ARCHIVO DE PROYECTO" : "PROJECT FILE"} / {String(selectedProject + 1).padStart(2, "0")}</p>
                <h3 id="project-modal-title">{proj.title[language]}</h3>
              </div>
              <button
                type="button"
                className="project-modal__close"
                onClick={() => setSelectedProject(null)}
                aria-label={text.close}
              >
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
                  <path strokeLinecap="round" strokeLinejoin="round" d="m6 6 12 12M18 6 6 18" />
                </svg>
              </button>
            </div>

            <div className="project-modal__body">
              <div className="modal-details" dangerouslySetInnerHTML={{ __html: proj.details[language] }} />

              {proj.noPublicDemoNote && !proj.demoUrl && (
                <p className="project-modal__note">{proj.noPublicDemoNote[language]}</p>
              )}

              <div className="modal-tech">
                <p>{language === "es" ? "TECNOLOGÍAS" : "TECH STACK"}</p>
                <div>
                  {proj.technologies.map((technology) => <span key={technology}>{technology}</span>)}
                </div>
              </div>

              {projectLinks.length > 0 && (
                <div className="modal-actions">
                  {projectLinks.map((link) => (
                    <a
                      key={link.href}
                      href={link.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={`modal-link ${btnStyle[link.variant]}`}
                    >
                      {link.label}<span aria-hidden="true">↗</span>
                    </a>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </section>
  );
};

export default ProjectsSection;
