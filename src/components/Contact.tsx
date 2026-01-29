import { Mail, Linkedin, FileText } from 'lucide-react';
import { resumeURL } from '../data/portfolioData';

export function Contact() {
  const email = "leon.shimizu@example.com";
  const linkedinUrl = "https://linkedin.com/in/leonshimizu";

  return (
    <section id="contact" className="min-h-screen flex items-center justify-center px-6 py-20">
      <div className="max-w-3xl w-full">
        <div className="font-mono mb-8">
          <div className="text-terminal-dim mb-2">
            <span className="text-terminal">guest@portfolio</span>:~$
          </div>
          <div className="text-terminal mb-6">
            {'> connect --email ' + email + ' --linkedin ' + linkedinUrl + ' --resume ' + resumeURL}
          </div>
        </div>

        <div className="space-y-6">
          <div className="flex items-center gap-4 p-4 border border-terminal hover:bg-terminal hover:bg-opacity-10 transition-all group">
            <Mail className="text-terminal terminal-glow group-hover:scale-110 transition-transform" size={32} />
            <div className="font-mono">
              <div className="text-terminal-dim text-sm">EMAIL:</div>
              <a
                href={`mailto:${email}`}
                className="text-terminal hover:text-terminal-bright underline"
              >
                {email}
              </a>
            </div>
          </div>

          <div className="flex items-center gap-4 p-4 border border-terminal hover:bg-terminal hover:bg-opacity-10 transition-all group">
            <Linkedin className="text-terminal terminal-glow group-hover:scale-110 transition-transform" size={32} />
            <div className="font-mono">
              <div className="text-terminal-dim text-sm">LINKEDIN:</div>
              <a
                href={linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-terminal hover:text-terminal-bright underline"
              >
                {linkedinUrl}
              </a>
            </div>
          </div>

          <div className="flex items-center gap-4 p-4 border border-terminal hover:bg-terminal hover:bg-opacity-10 transition-all group">
            <FileText className="text-terminal terminal-glow group-hover:scale-110 transition-transform" size={32} />
            <div className="font-mono">
              <div className="text-terminal-dim text-sm">RESUME:</div>
              <a
                href={resumeURL}
                target="_blank"
                rel="noopener noreferrer"
                download
                className="text-terminal hover:text-terminal-bright underline"
              >
                Download Resume
              </a>
            </div>
          </div>
        </div>

        <div className="font-mono mt-12 text-terminal text-center">
          <p className="mb-2">{'> Connection established successfully.'}</p>
          <p className="text-terminal-dim">{'> Awaiting response..._'}</p>
        </div>
      </div>
    </section>
  );
}
