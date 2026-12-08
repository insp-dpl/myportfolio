import { useMemo, useState } from "react";
import { useApi, useDocumentTitle } from "../api.js";
import ProjectCard from "../components/ProjectCard.jsx";
import ProjectsTable from "../components/ProjectsTable.jsx";

export function matchesFilter(project, status, query) {
  const q = query.trim().toLowerCase();
  const inStatus = status === "All" || project.status === status;
  const text = [project.title, project.tagline, project.context, project.category, ...project.stack].join(" ").toLowerCase();
  return inStatus && (q === "" || text.includes(q));
}

export default function Projects() {
  useDocumentTitle("Projects");
  const { data: projects, loading, error } = useApi("/api/projects");
  const [status, setStatus] = useState("All");
  const [query, setQuery] = useState("");

  const statuses = useMemo(
    () => (projects ? ["All", ...new Set(projects.map((p) => p.status))] : ["All"]),
    [projects]
  );
  const shown = projects ? projects.filter((p) => matchesFilter(p, status, query)) : [];

  let countText = "";
  if (projects) {
    if (shown.length === projects.length) countText = `Showing all ${projects.length} projects.`;
    else if (shown.length === 0) countText = "No projects match. Try another status or search term.";
    else countText = `Showing ${shown.length} of ${projects.length} projects.`;
  }

  return (
    <div className="container">
      <div className="page-header">
        <p className="eyebrow">Portfolio</p>
        <h1>Projects</h1>
        <p>
          Web apps I've built for class, with a team, and on my own. Select a project to read about it,
          see screenshots, and get the code.
        </p>
      </div>

      <div className="filters">
        <fieldset className="filter-buttons">
          <legend>Filter by status</legend>
          {statuses.map((s) => (
            <button key={s} type="button" className="filter-btn" aria-pressed={status === s} onClick={() => setStatus(s)}>
              {s}
            </button>
          ))}
        </fieldset>
        <div className="search-field">
          <label htmlFor="project-search">Search projects</label>
          <input
            type="search"
            id="project-search"
            placeholder="e.g. Rails, Django, Stripe"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
        </div>
      </div>

      <p className="result-count" aria-live="polite">{countText}</p>
      {loading && <p className="muted" role="status">Loading projects...</p>}
      {error && <p role="alert">Projects couldn't load right now. Please refresh the page.</p>}

      {projects && (
        <>
          <ul className="card-grid">
            {shown.map((p) => (
              <ProjectCard key={p.slug} project={p} Heading="h2" />
            ))}
          </ul>

          <section className="section" aria-labelledby="glance-heading">
            <h2 id="glance-heading">All projects at a glance</h2>
            <ProjectsTable projects={shown} total={projects.length} />
          </section>
        </>
      )}
    </div>
  );
}