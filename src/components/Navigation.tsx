import { useState, useEffect } from 'react';

const sections = ['hero', 'about', 'skills', 'projects', 'contact'];

interface NavigationProps {
  currentSection: number;
  onNavigate: (index: number) => void;
}

export function Navigation({ currentSection, onNavigate }: NavigationProps) {
  const [isVisible, setIsVisible] = useState(true);

  useEffect(() => {
    let timeout: NodeJS.Timeout;
    const handleActivity = () => {
      setIsVisible(true);
      clearTimeout(timeout);
      timeout = setTimeout(() => setIsVisible(false), 3000);
    };

    window.addEventListener('mousemove', handleActivity);
    window.addEventListener('scroll', handleActivity);

    return () => {
      window.removeEventListener('mousemove', handleActivity);
      window.removeEventListener('scroll', handleActivity);
      clearTimeout(timeout);
    };
  }, []);

  return (
    <nav
      className={`fixed right-6 top-1/2 -translate-y-1/2 z-40 transition-opacity duration-300 ${
        isVisible ? 'opacity-100' : 'opacity-0'
      }`}
    >
      <div className="flex flex-col gap-3">
        {sections.map((section, index) => (
          <button
            key={section}
            onClick={() => onNavigate(index)}
            className={`w-3 h-3 rounded-full border-2 transition-all ${
              currentSection === index
                ? 'border-terminal bg-terminal shadow-terminal'
                : 'border-terminal-dim hover:border-terminal'
            }`}
            aria-label={`Navigate to ${section}`}
          />
        ))}
      </div>

      <div className="mt-6 font-mono text-xs text-terminal-dim text-right">
        <div>↑/↓</div>
        <div className="text-[10px]">navigate</div>
      </div>
    </nav>
  );
}
