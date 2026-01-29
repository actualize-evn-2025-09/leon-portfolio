import { useTypewriter } from '../hooks/useTypewriter';

export function Hero() {
  const tagline = "Coding the future, one commit at a time";
  const { displayedText, isComplete } = useTypewriter(tagline, 60, 500);

  return (
    <section id="hero" className="min-h-screen flex flex-col items-center justify-center px-6 py-20">
      <pre className="text-terminal text-xs sm:text-sm md:text-base lg:text-lg mb-8 terminal-glow select-none" aria-label="Leon Shimizu ASCII Logo">
{`
 ██╗     ███████╗ ██████╗ ███╗   ██╗
 ██║     ██╔════╝██╔═══██╗████╗  ██║
 ██║     █████╗  ██║   ██║██╔██╗ ██║
 ██║     ██╔══╝  ██║   ██║██║╚██╗██║
 ███████╗███████╗╚██████╔╝██║ ╚████║
 ╚══════╝╚══════╝ ╚═════╝ ╚═╝  ╚═══╝

 ███████╗██╗  ██╗██╗███╗   ███╗██╗███████╗██╗   ██╗
 ██╔════╝██║  ██║██║████╗ ████║██║╚══███╔╝██║   ██║
 ███████╗███████║██║██╔████╔██║██║  ███╔╝ ██║   ██║
 ╚════██║██╔══██║██║██║╚██╔╝██║██║ ███╔╝  ██║   ██║
 ███████║██║  ██║██║██║ ╚═╝ ██║██║███████╗╚██████╔╝
 ╚══════╝╚═╝  ╚═╝╚═╝╚═╝     ╚═╝╚═╝╚══════╝ ╚═════╝
`}
      </pre>

      <div className="text-center mb-8">
        <h1 className="text-2xl md:text-4xl font-bold text-terminal mb-4 terminal-glow">
          SOFTWARE ENGINEER
        </h1>
        <p className="text-lg md:text-xl text-terminal font-mono">
          {displayedText}
          {!isComplete && <span className="animate-pulse">_</span>}
        </p>
      </div>

      <div className="text-terminal text-sm mt-12 animate-pulse">
        <p>[ Press any key or scroll to continue ]</p>
      </div>
    </section>
  );
}
