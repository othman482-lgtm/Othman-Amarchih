import { NavLink, Route, Routes } from 'react-router-dom'
import Home from './pages/Home'
import Projects from './pages/Projects'
import Experience from './pages/Experience'
import Skills from './pages/Skills'
import Resume from './pages/Resume'
import './App.css'

const navItems = [
  { path: '/', label: 'Home' },
  { path: '/projects', label: 'Projects' },
  { path: '/resume', label: 'Resume' },
  { path: '/experience', label: 'Experience' },
  { path: '/skills', label: 'Skills' },
]

function App() {
  return (
    <div className="app-shell">
      <header className="site-header">
        <div className="brand">
          <div className="brand-mark">OA</div>
          <div>
            <p className="brand-name">Othman Amarchih</p>
            <p className="brand-tag">Product-minded engineer</p>
          </div>
        </div>
        <nav className="site-nav">
          {navItems.map((item) => (
            <NavLink key={item.path} to={item.path} className={({ isActive }) => `nav-link${isActive ? ' active' : ''}`} end={item.path === '/'}>
              {item.label}
            </NavLink>
          ))}
        </nav>
        <a className="cta-link" href="mailto:hello@othmanamarchih.com">Say hello</a>
      </header>
      <main>
        <Routes>
          <Route index element={<Home />} />
          <Route path="/projects" element={<Projects />} />
          <Route path="/resume" element={<Resume />} />
          <Route path="/experience" element={<Experience />} />
          <Route path="/skills" element={<Skills />} />
        </Routes>
      </main>
      <footer className="site-footer">
        <p>(c) {new Date().getFullYear()} Othman Amarchih - Built with Vite & React</p>
        <a href="https://github.com/othmanamarchih" target="_blank" rel="noreferrer">
          GitHub Profile -&gt;
        </a>
      </footer>
    </div>
  )
}

export default App
