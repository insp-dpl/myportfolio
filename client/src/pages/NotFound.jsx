import { Link } from "react-router-dom";
import { useDocumentTitle } from "../api.js";

export default function NotFound({ what = "page" }) {
  useDocumentTitle(`${what === "project" ? "Project" : "Page"} not found`);
  return (
    <div className="container not-found">
      <h1>{what === "project" ? "Project not found" : "Page not found"}</h1>
      <p className="muted">That {what} doesn't exist or the link is broken.</p>
      <Link className="btn" to={what === "project" ? "/projects" : "/"}>
        {what === "project" ? "Back to all projects" : "Go to the home page"}
      </Link>
    </div>
  );
}