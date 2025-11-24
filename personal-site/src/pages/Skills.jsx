import './pages.css'
import { skills } from '../data/siteData'

export default function Skills() {
  return (
    <section className="page">
      <h1>Skills</h1>
      <p className="summary">
        I ship with a balanced toolkit-modern frontend engineering, pragmatic backend know-how, and the product
        instincts needed to turn ambiguous ideas into polished features.
      </p>
      <div className="skills-grid">
        {Object.entries(skills).map(([category, items]) => (
          <article className="card skills-card" key={category}>
            <h3>{category}</h3>
            <div className="pill-row">
              {items.map((item) => (
                <span className="pill" key={item}>
                  {item}
                </span>
              ))}
            </div>
          </article>
        ))}
      </div>
    </section>
  )
}
