import { HashRouter, Routes, Route } from 'react-router-dom';
import Orbs from './components/Orbs';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Skills from './components/Skills';
import Experience from './components/Experience';
import Projects from './components/Projects';
import ProjectDetail from './components/ProjectDetail';
import Education from './components/Education';
import Resume from './components/Resume';
import Contact from './components/Contact';
import Footer from './components/Footer';
import { portfolio } from './data/portfolio';

export default function App() {
  return (
    // HashRouter: deep links like /#/projects/[slug] work on any static host
    // without server rewrites, so project URLs survive reloads and sharing.
    <HashRouter>
      <a
        href="#main"
        className="skip-link"
        onClick={(e) => {
          e.preventDefault();
          document.getElementById('main')?.focus();
        }}
      >
        Skip to content
      </a>
      <Orbs />
      <Navbar />
      <main id="main" tabIndex={-1}>
        <Routes>
          <Route path="/projects/:slug" element={<ProjectDetail portfolio={portfolio} />} />
          <Route
            path="*"
            element={
              <>
                <Hero profile={portfolio.profile} />
                <About profile={portfolio.profile} />
                <Skills groups={portfolio.skillGroups} />
                <Experience items={portfolio.experience} />
                <Projects items={portfolio.projects} />
                <Education items={portfolio.education} />
                <Resume profile={portfolio.profile} />
                <Contact profile={portfolio.profile} />
              </>
            }
          />
        </Routes>
      </main>
      <Footer profile={portfolio.profile} />
    </HashRouter>
  );
}
