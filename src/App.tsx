import { useState, useEffect } from 'react';
import { BootScreen } from './components/BootScreen';
import { Hero } from './components/Hero';
import { About } from './components/About';
import { Skills } from './components/Skills';
import { Projects } from './components/Projects';
import { Contact } from './components/Contact';
import { Navigation } from './components/Navigation';
import { Controls } from './components/Controls';
import { CRTOverlay } from './components/CRTOverlay';

const sections = ['hero', 'about', 'skills', 'projects', 'contact'];

function App() {
  const [isBooting, setIsBooting] = useState(true);
  const [isDarkMode, setIsDarkMode] = useState(true);
  const [isCRTMode, setIsCRTMode] = useState(true);
  const [currentSection, setCurrentSection] = useState(0);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (isBooting) return;

      if (e.key === 'ArrowDown' || e.key === 'j') {
        e.preventDefault();
        navigateToSection((currentSection + 1) % sections.length);
      } else if (e.key === 'ArrowUp' || e.key === 'k') {
        e.preventDefault();
        navigateToSection((currentSection - 1 + sections.length) % sections.length);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [currentSection, isBooting]);

  useEffect(() => {
    const handleScroll = () => {
      if (isBooting) return;

      const scrollPosition = window.scrollY + window.innerHeight / 2;

      sections.forEach((section, index) => {
        const element = document.getElementById(section);
        if (element) {
          const { offsetTop, offsetHeight } = element;
          if (scrollPosition >= offsetTop && scrollPosition < offsetTop + offsetHeight) {
            setCurrentSection(index);
          }
        }
      });
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, [isBooting]);

  const navigateToSection = (index: number) => {
    const element = document.getElementById(sections[index]);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
      setCurrentSection(index);
    }
  };

  const handleBootComplete = () => {
    setIsBooting(false);
  };

  return (
    <div className={`${isDarkMode ? 'theme-dark' : 'theme-light'} transition-colors duration-500`}>
      {isBooting && <BootScreen onComplete={handleBootComplete} />}

      {!isBooting && (
        <>
          <CRTOverlay isActive={isCRTMode} />
          <Controls
            isDarkMode={isDarkMode}
            isCRTMode={isCRTMode}
            onToggleDark={() => setIsDarkMode(!isDarkMode)}
            onToggleCRT={() => setIsCRTMode(!isCRTMode)}
          />
          <Navigation currentSection={currentSection} onNavigate={navigateToSection} />

          <main className="relative">
            <Hero />
            <About />
            <Skills />
            <Projects />
            <Contact />
          </main>

          <footer className="py-8 text-center font-mono text-sm text-terminal-dim border-t border-terminal">
            <p>© 2024 Leon Shimizu. All rights reserved.</p>
            <p className="mt-2 text-xs">Built with React + Vite + Tailwind CSS</p>
          </footer>
        </>
      )}
    </div>
  );
}

export default App;
