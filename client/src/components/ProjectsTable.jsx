import { Link } from "react-router-dom";
import StatusBadge from "./StatusBadge.jsx";

export default function ProjectsTable({ projects, total }) {
  return (
    <div className="table-wrap">
      <table className="data-table" id="projects-table">
        <caption>Projects by category, tech stack, context, and status</caption>
        <thead>
          <tr>
            <th scope="col">Project</th>
            <th scope="col">Category</th>
            <th scope="col">Tech stack</th>
            <th scope="col">Context</th>
            <th scope="col">Status</th>
          </tr>
        </thead>
        <tbody>
          {projects.map((p) => (
            <tr key={p.slug}>
              <th scope="row">
                <Link to={`/projects/${p.slug}`}>{p.title}</Link>
              </th>
              <td>{p.category}</td>
              <td>{p.stack.join(", ")}</td>
              <td>{p.context}</td>
              <td><StatusBadge status={p.status} /></td>
            </tr>
          ))}
        </tbody>
        <tfoot>
          <tr>
            <td colSpan={5}>{total} projects total &middot; loaded from the SQLite database</td>
          </tr>
        </tfoot>
      </table>
    </div>
  );
}