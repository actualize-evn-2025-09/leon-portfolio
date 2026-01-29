import { useState, useEffect } from 'react';

interface BootScreenProps {
  onComplete: () => void;
}

const bootMessages = [
  "INITIALIZING SYSTEM...",
  "LOADING BIOS...",
  "CPU: Intel Core i9-13900K",
  "RAM: 64GB DDR5",
  "DISK: 2TB NVMe SSD",
  "",
  "BOOTING LEON SHIMIZU PORTFOLIO... OK",
  "LOADING MODULES... OK",
  "INITIALIZING NETWORK... OK",
  "STARTING SERVICES... OK",
  "",
  "SYSTEM READY.",
  ""
];

export function BootScreen({ onComplete }: BootScreenProps) {
  const [visibleLines, setVisibleLines] = useState<string[]>([]);
  const [showCursor, setShowCursor] = useState(true);

  useEffect(() => {
    let currentLine = 0;
    const intervalId = setInterval(() => {
      if (currentLine < bootMessages.length) {
        setVisibleLines((prev) => [...prev, bootMessages[currentLine]]);
        currentLine++;
      } else {
        clearInterval(intervalId);
        setTimeout(() => {
          onComplete();
        }, 800);
      }
    }, 200);

    const cursorBlink = setInterval(() => {
      setShowCursor((prev) => !prev);
    }, 500);

    return () => {
      clearInterval(intervalId);
      clearInterval(cursorBlink);
    };
  }, [onComplete]);

  return (
    <div className="fixed inset-0 z-50 bg-black text-terminal flex items-center justify-center p-8">
      <div className="font-mono text-sm md:text-base max-w-3xl w-full">
        {visibleLines.map((line, index) => (
          <div key={index} className="mb-1">
            {line}
          </div>
        ))}
        <span className={`${showCursor ? 'opacity-100' : 'opacity-0'}`}>█</span>
      </div>
    </div>
  );
}
