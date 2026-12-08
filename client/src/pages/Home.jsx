import { Link } from "react-router-dom";
import { useApi, useDocumentTitle } from "../api.js";
import { CONTACT } from "../siteInfo.js";
import ProjectCard from "../components/ProjectCard.jsx";

function greeting() {
  const now = new Date();
  const h = now.getHours();
  const hello = h < 12 ? "Good morning" : h < 18 ? "Good afternoon" : "Good evening";
  const date = now.toLocaleDateString("en-US", { weekday: "long", month: "long", day: "numeric" });
  return `${hello}! Thanks for stopping by on this ${date}.`;
}

export default function Home() {
  useDocumentTitle(null);
  const { data: projects, loading, error } = useApi("/api/projects");

  return (
    <>
      <div className="container hero">
        <div className="hero-text">
          <h1>I'm Alvin, a Software Developer</h1>
          <p>
            Computer science student in Minnesota. I build full-stack web apps, and I'm headed into
            embedded systems for medical devices.
          </p>
          <p className="muted">{greeting()}</p>
          <Link className="scroll-btn" to={{ hash: "#about" }} aria-label="Jump to the About section">
            <span aria-hidden="true">&#8595;</span>
          </Link>
        </div>

        <figure className="hero-photo">
          <img
            src="/images/profile.png"
            alt="Portrait of Alvin Mawlue"
            onError={(e) => {
              if (!e.currentTarget.src.endsWith("profile.svg")) e.currentTarget.src = "/images/profile.svg";
            }}
          />
        </figure>

        <div className="hero-aside">
          <section aria-labelledby="aside-about">
            <h2 id="aside-about">About me</h2>
            <p>Final-semester CS student who switched over from political science.</p>
            <Link className="arrow-link" to={{ hash: "#about" }}>
              Learn more <span aria-hidden="true">&rarr;</span>
            </Link>
          </section>
          <section aria-labelledby="aside-work">
            <h2 id="aside-work">My work</h2>
            <p>Full-stack web apps built with Rails, Django, React, and Node.</p>
            <Link className="arrow-link" to="/projects">
              Browse portfolio <span aria-hidden="true">&rarr;</span>
            </Link>
          </section>
          <section aria-labelledby="aside-follow">
            <h2 id="aside-follow">Follow me</h2>
            <ul className="social-list">
              <li><a href={CONTACT.github}>GitHub</a></li>
              <li><a href={CONTACT.linkedin}>LinkedIn</a></li>
            </ul>
          </section>
        </div>
      </div>

      <section className="section section-alt" id="about" aria-labelledby="about-heading" tabIndex={-1}>
        <div className="container">
          <div className="about-grid">
            <div>
              <p className="eyebrow">About me</p>
              <h2 id="about-heading">I like software that sits close to the hardware</h2>
              <p>
                I started college in political science and switched to computer science. Now I'm in my
                last semester. My coursework covers operating systems, networking, security, reverse
                engineering, and algorithms. I also have experience building full-stack web apps with Rails, Django, React, and Node.
              </p>
              <p>
                Next I'm going for a master's in embedded systems. My goal is to write reliable software
                for medical devices.
              </p>
              <Link className="arrow-link" to="/contact">
                Get in touch <span aria-hidden="true">&rarr;</span>
              </Link>
            </div>

            <dl className="stats">
              <div className="stat"><dt>Featured projects</dt><dd>{projects ? projects.length : "3"}</dd></div>
              <div className="stat"><dt>Languages I work in</dt><dd>5</dd></div>
              <div className="stat"><dt>Team projects this year</dt><dd>2</dd></div>
              <div className="stat"><dt>Graduating</dt><dd>2026</dd></div>
            </dl>
          </div>

          <div className="skills-grid">
            <div>
              <h3>Languages</h3>
              <ul>
                <li>C</li><li>Python</li><li>Ruby</li><li>JavaScript</li><li>SQL</li>
              </ul>
            </div>
            <div>
              <h3>Frameworks &amp; tools</h3>
              <ul>
                <li>React</li><li>Node.js &amp; Express</li><li>Ruby on Rails</li><li>Django</li><li>Git &amp; GitHub</li>
              </ul>
            </div>
            <div>
              <h3>Focus areas</h3>
              <ul>
                <li>Embedded systems</li><li>Systems programming</li><li>Security &amp; malware analysis</li><li>Full-stack web apps</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      <section className="section" aria-labelledby="featured-heading">
        <div className="container">
          <div className="section-head">
            <div>
              <p className="eyebrow">Selected work</p>
              <h2 id="featured-heading">Featured projects</h2>
            </div>
            <Link className="arrow-link" to="/projects">
              All projects <span aria-hidden="true">&rarr;</span>
            </Link>
          </div>
          {loading && <p className="muted" role="status">Loading projects...</p>}
          {error && <p role="alert">Projects couldn't load right now. Please refresh the page.</p>}
          {projects && (
            <ul className="card-grid">
              {projects.slice(0, 3).map((p) => (
                <ProjectCard key={p.slug} project={p} Heading="h3" />
              ))}
            </ul>
          )}
        </div>
      </section>

      <div className="container">
        <div className="cta">
          <h2>Hiring, or have a project in mind?</h2>
          <Link className="btn" to="/contact">
            Let's talk <span aria-hidden="true">&rarr;</span>
          </Link>
        </div>
      </div>
    </>
  );
}