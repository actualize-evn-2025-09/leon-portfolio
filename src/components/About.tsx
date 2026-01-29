import { useState, useEffect } from 'react';
import { funFacts } from '../data/portfolioData';

export function About() {
  const [visibleLines, setVisibleLines] = useState<number>(0);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting && visibleLines === 0) {
          let line = 0;
          const maxLines = 5 + funFacts.length;
          const intervalId = setInterval(() => {
            if (line < maxLines) {
              setVisibleLines((prev) => prev + 1);
              line++;
            } else {
              clearInterval(intervalId);
            }
          }, 200);

          return () => clearInterval(intervalId);
        }
      },
      { threshold: 0.3 }
    );

    const element = document.getElementById('about');
    if (element) observer.observe(element);

    return () => observer.disconnect();
  }, [visibleLines]);

  return (
    <section id="about" className="min-h-screen flex items-center justify-center px-6 py-20">
      <div className="max-w-3xl w-full font-mono">
        {visibleLines >= 1 && (
          <div className="mb-2 text-terminal-dim">
            <span className="text-terminal">guest@portfolio</span>:~$
          </div>
        )}

        {visibleLines >= 2 && (
          <div className="mb-4 text-terminal">
            {'> about_me --name "Leon Shimizu" --role "Software Engineer"'}
          </div>
        )}

        {visibleLines >= 3 && (
          <div className="mb-6 text-terminal pl-4 border-l-2 border-terminal">
            <p className="mb-3">
              Full-stack developer with a passion for building elegant solutions to complex problems.
              Experienced in Ruby on Rails, React, and PostgreSQL.
            </p>
            <p>
              When I'm not coding, you can find me on the basketball court representing Guam or
              perfecting my spicy miso ramen recipe.
            </p>
          </div>
        )}

        {visibleLines >= 4 && (
          <div className="mb-2 text-terminal-dim mt-8">
            <span className="text-terminal">guest@portfolio</span>:~$
          </div>
        )}

        {visibleLines >= 5 && (
          <div className="mb-4 text-terminal">
            {'> cat fun_facts.txt'}
          </div>
        )}

        {funFacts.map((fact, index) => (
          visibleLines >= 6 + index && (
            <div key={index} className="text-terminal pl-4 mb-2">
              {fact}
            </div>
          )
        ))}
      </div>
    </section>
  );
}
