import { CONTACT } from "../siteInfo.js";

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="container footer-inner">
        <p>&copy; {new Date().getFullYear()} Alvin  Mawlue</p>
        <ul className="footer-links">
          <li><a href={CONTACT.github}>GitHub</a></li>
          <li><a href={CONTACT.linkedin}>LinkedIn</a></li>
        </ul>
      </div>
    </footer>
  );
}