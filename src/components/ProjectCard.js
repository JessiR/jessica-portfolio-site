import Image from "next/image";
import Link from "next/link";

export default function ProjectCard({
  title,
  category,
  slug,
  image,
  shape = "standard", // "wide", "standard", "square", or "tall"
}) {
  const tags = category ? category.split("·").map((tag) => tag.trim()) : [];
  return (
    <article>
      <Link href={`/projects/${slug}`} className="project-card">
        <div className={`project-card-media project-card-media--${shape}`}>
          {image ? (
            <Image
              className="project-card-image"
              src={image}
              alt={`Screenshot of the ${title} website`}
              fill
              sizes="(max-width: 800px) 100vw, 580px"
            />
          ) : (
            // Shown until a screenshot is added for this project
            <span className="project-card-placeholder" aria-hidden="true">
              {title.charAt(0)}
            </span>
          )}
        </div>

        <div className="project-card-title">
          <h3>{title}</h3>
          <svg
            className="project-card-arrow"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.5"
            aria-hidden="true"
          >
            <path d="M7 17L17 7M8 7h9v9" />
          </svg>
        </div>
        {tags.length > 0 && (
            <ul className="project-card-tags">
              {tags.map((tag) => (
                <li key={tag}>{tag}</li>
              ))}
            </ul>
          )}
      </Link>
    </article>
  );
}