import { useDocumentTitle } from "../api.js";
import { CONTACT } from "../siteInfo.js";
import ContactForm from "../components/ContactForm.jsx";

export default function Contact() {
  useDocumentTitle("Contact");

  return (
    <div className="container">
      <div className="page-header">
        <p className="eyebrow">Contact</p>
        <h1>Let's work together</h1>
        <p>
          Hiring for an internship or entry-level role, or want to collaborate on a project? Reach out
          directly, or send a message with the form. Fields marked with{" "}
          <span className="required-mark" aria-hidden="true">*</span>
          <span className="visually-hidden">an asterisk</span> are required.
        </p>
      </div>

      <div className="form-layout">
        <ContactForm />

        <section className="panel" aria-labelledby="contact-heading">
          <h2 id="contact-heading">Best ways to contact me</h2>
          <ul>
            <li>GitHub: <a href={CONTACT.github}>{CONTACT.githubLabel}</a></li>
            <li>LinkedIn: <a href={CONTACT.linkedin}>{CONTACT.linkedinLabel}</a></li>
            <li>Phone: <a href={CONTACT.phoneHref}>{CONTACT.phoneLabel}</a></li>
          </ul>
          <p className="muted">Based in the Minnesota area (Central Time).</p>
        </section>
      </div>
    </div>
  );
}