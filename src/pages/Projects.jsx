import './pages.css';
import { projects } from '../data/siteData';

export default function Projects() {
  return (
    <section className="page">
      <h1>Projects</h1>
      <p className="summary">
        A few things I&apos;ve built recently. Every project is open source and lives on GitHub—dive in, clone,
        or say hi if you have ideas to collaborate.
      </p>
      <div className="projects-grid">
        {projects.map((project) => (
          <article className="card" key={project.title}>
            <header>
              <h3>{project.title}</h3>
            </header>
            <p>{project.description}</p>
            <div className="pill-row">
              {project.tech.map((stack) => (
                <span className="pill" key={stack}>
                  {stack}
                </span>
              ))}
            </div>
            <a className="link" href={project.url} target="_blank" rel="noreferrer">
              View on GitHub →
            </a>
          </article>
        ))}
      </div>
    </section>
  );
}

