import { Link } from "react-router-dom";

// The title is the only real link; CSS stretches it over the whole card.
export default function ProjectCard({ project, Heading = "h2" }) {
  return (
    <li className="project-card">
      {project.cover && <img src={project.cover.src} alt="" width="1200" height="750" loading="lazy" />}
      <div className="card-body">
        <p className="card-meta">
          {project.context} &middot; {project.status}
        </p>
        <Heading className="card-title">
          <Link to={`/projects/${project.slug}`}>{project.title}</Link>
        </Heading>
        <p>{project.tagline}</p>
        <ul className="tag-list" aria-label="Tech stack">
          {project.stack.slice(0, 3).map((t) => (
            <li key={t}>{t}</li>
          ))}
        </ul>
        <span className="card-cta" aria-hidden="true">View project &rarr;</span>
      </div>
    </li>
  );
}