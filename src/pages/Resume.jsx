import './pages.css';
import { resumeSections } from '../data/siteData';

export default function Resume() {
  return (
    <section className="page">
      <h1>Resume</h1>
      <p className="summary">
        Here&apos;s the quick-read snapshot. Prefer a PDF? Grab it below and feel free to reach out for a deeper dive
        or tailored version.
      </p>
      <div className="timeline">
        {resumeSections.map((section) => (
          <article className="resume-section" key={section.heading}>
            <h3>{section.heading}</h3>
            <ul className="resume-list">
              {section.items.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </article>
        ))}
      </div>
      <a className="download-button" href="/resume.pdf" download>
        Download Resume
      </a>
    </section>
  );
}

