import { Link, useParams } from "react-router-dom";
import { useApi, useDocumentTitle } from "../api.js";
import Gallery from "../components/Gallery.jsx";
import StatusBadge from "../components/StatusBadge.jsx";
import NotFound from "./NotFound.jsx";

export default function ProjectDetail() {
  const { slug } = useParams();
  const { data: p, loading, error } = useApi(`/api/projects/${encodeURIComponent(slug)}`);
  useDocumentTitle(p ? p.title : loading ? "Project" : "Project not found");

  if (loading) {
    return (
      <div className="container">
        <p className="muted page-header" role="status">Loading project...</p>
      </div>
    );
  }
  if (error?.status === 404) return <NotFound what="project" />;
  if (error) {
    return (
      <div className="container page-header">
        <h1>Something went wrong</h1>
        <p role="alert">This project couldn't load right now. Please refresh the page.</p>
      </div>
    );
  }

  return (
    <div className="container">
      <nav className="breadcrumb" aria-label="Breadcrumb">
        <ol>
          <li><Link to="/projects">Projects</Link></li>
          <li><span aria-current="page">{p.title}</span></li>
        </ol>
      </nav>

      <header className="project-hero">
        <p className="eyebrow">{p.category} &middot; {p.context}</p>
        <h1>{p.title}</h1>
        <p className="tagline">{p.tagline}</p>
        <ul className="tag-list" aria-label="Tech stack">
          {p.stack.map((t) => <li key={t}>{t}</li>)}
        </ul>
        <div className="btn-row">
          {p.github_url && <a className="btn" href={p.github_url}>View code on GitHub</a>}
          {p.live_url && <a className="btn btn-ghost" href={p.live_url}>Visit live site</a>}
        </div>
      </header>

      <Gallery images={p.images} />

      <div className="project-body">
        <div>
          <h2>Overview</h2>
          {p.overview.map((para) => <p key={para}>{para}</p>)}
          <h2>What I built</h2>
          <ul>
            {p.highlights.map((h) => <li key={h}>{h}</li>)}
          </ul>
        </div>

        <aside aria-labelledby="details-heading">
          <h2 id="details-heading">Project details</h2>
          <div className="table-wrap">
            <table className="data-table details-table">
              <caption className="visually-hidden">Details for {p.title}</caption>
              <tbody>
                <tr><th scope="row">Role</th><td>{p.role}</td></tr>
                <tr><th scope="row">Context</th><td>{p.context}</td></tr>
                <tr><th scope="row">Category</th><td>{p.category}</td></tr>
                <tr><th scope="row">Tech stack</th><td>{p.stack.join(", ")}</td></tr>
                <tr><th scope="row">Status</th><td><StatusBadge status={p.status} /></td></tr>
                {p.github_url && (
                  <tr><th scope="row">Code</th><td><a href={p.github_url}>GitHub repository</a></td></tr>
                )}
                {p.live_url && (
                  <tr><th scope="row">Hosted at</th><td><a href={p.live_url}>Live site</a></td></tr>
                )}
              </tbody>
            </table>
          </div>
        </aside>
      </div>

      <nav className="project-pager" aria-label="More projects">
        <Link className="prev" to={`/projects/${p.prev.slug}`}>
          <span>Previous project</span>{p.prev.title}
        </Link>
        <Link className="next" to={`/projects/${p.next.slug}`}>
          <span>Next project</span>{p.next.title}
        </Link>
      </nav>
    </div>
  );
}