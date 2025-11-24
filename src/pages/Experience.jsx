import './pages.css';
import { experiences } from '../data/siteData';

export default function Experience() {
  return (
    <section className="page">
      <h1>Experience</h1>
      <p className="summary">
        From scrappy MVPs to enterprise platforms, I bring a collaborative approach, healthy pragmatism, and a
        focus on delightful UX.
      </p>
      <div className="timeline">
        {experiences.map((job) => (
          <article className="timeline-item" key={job.company}>
            <h3>
              {job.role} · {job.company}
            </h3>
            <span>{job.period}</span>
            <ul>
              {job.highlights.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </article>
        ))}
      </div>
    </section>
  );
}

