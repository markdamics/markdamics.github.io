import { useState } from 'react';
import { Navigate, Route, Routes } from 'react-router-dom';
import { Intro, introWasSeen } from './components/Intro';
import { Shell } from './components/Shell';
import { projects } from './data/site';
import { useTheme } from './hooks/useTheme';
import { About } from './pages/About';
import { Contact } from './pages/Contact';
import { Experience } from './pages/Experience';
import { Home } from './pages/Home';
import { ProjectPage } from './pages/ProjectPage';
import { Projects } from './pages/Projects';

export function App() {
  const { theme, setTheme } = useTheme();
  const [showIntro, setShowIntro] = useState(() => !introWasSeen());

  if (showIntro) return <Intro onDone={() => setShowIntro(false)} />;

  return (
    <Shell theme={theme} onThemeChange={setTheme}>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/projects" element={<Projects />} />
        {projects.map((project) => (
          <Route
            key={project.slug}
            path={`/projects/${project.slug}`}
            element={<ProjectPage key={project.slug} project={project} />}
          />
        ))}
        <Route path="/experience" element={<Experience />} />
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </Shell>
  );
}
