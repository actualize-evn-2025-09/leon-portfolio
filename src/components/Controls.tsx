import { Sun, Monitor } from 'lucide-react';

interface ControlsProps {
  isDarkMode: boolean;
  isCRTMode: boolean;
  onToggleDark: () => void;
  onToggleCRT: () => void;
}

export function Controls({ isDarkMode, isCRTMode, onToggleDark, onToggleCRT }: ControlsProps) {
  return (
    <div className="fixed top-6 right-6 z-40 flex gap-4">
      <button
        onClick={onToggleDark}
        className="p-3 border-2 border-terminal bg-black bg-opacity-80 hover:bg-terminal hover:text-black transition-all terminal-glow"
        aria-label="Toggle theme"
        title={isDarkMode ? 'Switch to light mode' : 'Switch to dark mode'}
      >
        <Sun size={20} className={isDarkMode ? 'text-terminal' : 'text-black'} />
      </button>

      <button
        onClick={onToggleCRT}
        className="p-3 border-2 border-terminal bg-black bg-opacity-80 hover:bg-terminal hover:text-black transition-all terminal-glow"
        aria-label="Toggle CRT mode"
        title={isCRTMode ? 'Disable CRT effect' : 'Enable CRT effect'}
      >
        <Monitor size={20} className={isDarkMode ? 'text-terminal' : 'text-black'} />
      </button>
    </div>
  );
}
