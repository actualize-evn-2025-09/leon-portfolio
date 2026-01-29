import { skills } from '../data/portfolioData';

export function Skills() {
  return (
    <section id="skills" className="min-h-screen flex items-center justify-center px-6 py-20">
      <div className="max-w-4xl w-full">
        <div className="font-mono mb-8">
          <div className="text-terminal-dim mb-2">
            <span className="text-terminal">guest@portfolio</span>:~$
          </div>
          <div className="text-terminal">
            {'> ls -la /skills/'}
          </div>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
          {skills.map((skill, index) => (
            <div
              key={index}
              className="skill-chip border-2 border-terminal p-4 font-mono text-center text-terminal
                         hover:bg-terminal hover:text-black transition-all duration-300
                         hover:shadow-terminal cursor-pointer group"
            >
              <div className="text-xs mb-1 text-terminal-dim group-hover:text-black">┌─────┐</div>
              <div className="font-bold">{skill}</div>
              <div className="text-xs mt-1 text-terminal-dim group-hover:text-black">└─────┘</div>
            </div>
          ))}
        </div>

        <div className="font-mono mt-8 text-terminal-dim">
          <p>Total: {skills.length} skills loaded</p>
        </div>
      </div>
    </section>
  );
}
