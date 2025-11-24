import './pages.css';
import { profile } from '../data/siteData';

export default function Home() {
  return (
    <section className="page home-page">
      <div className="hero">
        <div className="hero-text">
          <p className="eyebrow">Hello, I&apos;m</p>
          <h1>{profile.name}</h1>
          <p className="tagline">{profile.tagline}</p>
          <p className="summary">{profile.summary}</p>
          <div className="meta">
            <span>{profile.location}</span>
            <span className="dot" />
            <span>{profile.availability}</span>
          </div>
        </div>
        <div className="hero-photo">
          <img src={profile.headshot} alt={`${profile.name} headshot`} />
        </div>
      </div>
    </section>
  );
}

