import { useState } from 'react';
import { ChevronRight, ChevronDown, ExternalLink, Github } from 'lucide-react';
import { capstone, miniCapstone, projects } from '../data/portfolioData';

interface Project {
  title: string;
  description: string;
  techStack: string[];
  image: string;
  imageAlt: string;
  liveUrl: string;
  repoUrl: string;
}

interface ProjectBlockProps {
  project: Project;
  isFeatured?: boolean;
}

function ProjectBlock({ project, isFeatured = false }: ProjectBlockProps) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="mb-6 border border-terminal p-4 hover:shadow-terminal transition-shadow">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="w-full text-left font-mono text-terminal hover:text-terminal-bright transition-colors"
      >
        <div className="flex items-center gap-2">
          {isOpen ? <ChevronDown size={16} /> : <ChevronRight size={16} />}
          <span className="text-terminal-dim">{'>'}</span>
          <span>open {project.title.toLowerCase().replace(/\s+/g, '_')}</span>
          {isFeatured && <span className="text-xs ml-2 px-2 py-1 border border-terminal">FEATURED</span>}
        </div>
      </button>

      {isOpen && (
        <div className="mt-4 pl-6 border-l-2 border-terminal space-y-2 font-mono text-sm animate-slide-down">
          <div className="text-terminal">
            <span className="text-terminal-dim">| Title:</span> {project.title}
          </div>
          <div className="text-terminal">
            <span className="text-terminal-dim">| Stack:</span> {project.techStack.join(', ')}
          </div>
          <div className="text-terminal">
            <span className="text-terminal-dim">| Desc :</span> {project.description}
          </div>
          {project.liveUrl && (
            <div className="text-terminal flex items-center gap-2">
              <span className="text-terminal-dim">| Demo :</span>
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-terminal-bright flex items-center gap-1 underline"
              >
                {project.liveUrl} <ExternalLink size={14} />
              </a>
            </div>
          )}
          <div className="text-terminal flex items-center gap-2">
            <span className="text-terminal-dim">| Repo :</span>
            <a
              href={project.repoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-terminal-bright flex items-center gap-1 underline"
            >
              {project.repoUrl} <Github size={14} />
            </a>
          </div>
          <div className="text-terminal-dim pt-2">
            {'> _'}
          </div>
        </div>
      )}
    </div>
  );
}

export function Projects() {
  const allProjects = [capstone, miniCapstone, ...projects];

  return (
    <section id="projects" className="min-h-screen flex items-center justify-center px-6 py-20">
      <div className="max-w-4xl w-full">
        <div className="font-mono mb-8">
          <div className="text-terminal-dim mb-2">
            <span className="text-terminal">guest@portfolio</span>:~$
          </div>
          <div className="text-terminal">
            {'> ls -la /projects/'}
          </div>
        </div>

        <div className="space-y-4">
          {allProjects.map((project, index) => (
            <ProjectBlock
              key={index}
              project={project}
              isFeatured={index < 2}
            />
          ))}
        </div>

        <div className="font-mono mt-8 text-terminal-dim">
          <p>Total: {allProjects.length} projects found</p>
        </div>
      </div>
    </section>
  );
}
