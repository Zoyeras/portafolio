import type { Language } from "../types/language";

const ProjectCard = ({
  title,
  description,
  image,
  technologies,
  language,
  number,
  featured,
  featuredLabel,
  detailsLabel,
  onClick,
}: {
  title: string;
  description: string;
  image: string;
  technologies: string[];
  language: Language;
  number: string;
  featured: boolean;
  featuredLabel: string;
  detailsLabel: string;
  onClick: () => void;
}) => {
  const visibleTechnologies = technologies.slice(0, featured ? 5 : 4);
  const isSpanish = language === "es";
  const imageLabel = featured
    ? (isSpanish ? "DESTACADO" : "FEATURED")
    : (isSpanish ? "FICHA" : "CASE FILE");
  const projectLabel = featured
    ? (isSpanish ? "PROYECTO DESTACADO" : "SELECTED PROJECT")
    : (isSpanish ? "TRABAJO SELECCIONADO" : "SELECTED WORK");

  return (
    <button
      type="button"
      className={`project-card ${featured ? "project-card--featured" : ""}`}
      onClick={onClick}
      aria-label={`${detailsLabel}: ${title}`}
    >
      <span className="project-card__media">
        <img src={image} alt="" loading="lazy" decoding="async" />
        <span className="project-card__image-wash" />
        <span className="project-card__image-meta">{number} / {imageLabel}</span>
        <span className="project-card__open" aria-hidden="true">↗</span>
        {featured && <span className="project-card__featured-tag">{featuredLabel}</span>}
      </span>

      <span className="project-card__body">
        <span className="project-card__eyebrow">{featured ? projectLabel : `${number} / ${projectLabel}`}</span>
        <span className="project-card__title">{title}</span>
        <span className="project-card__description">{description}</span>
        <span className="project-card__technologies">
          {visibleTechnologies.map((technology) => <span key={technology}>{technology}</span>)}
          {technologies.length > visibleTechnologies.length && (
            <span className="project-card__more">+{technologies.length - visibleTechnologies.length}</span>
          )}
        </span>
        <span className="project-card__details">{detailsLabel}<span aria-hidden="true">↗</span></span>
      </span>
    </button>
  );
};

export default ProjectCard;
