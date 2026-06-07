"use client";

import { useState, useEffect } from 'react';

const HELLO_PATTERN = [
  "000000000000000000000000000000000000000000000",
  "000000040004044344040000040000004340040000000",
  "000000040004040000040000040000040004040000000",
  "000000044444044420040000040000040004040000000",
  "000000040004040000040000040000040004000000000",
  "000000040004044444044444044344004440040000000",
  "000000000000000000000000000000000000000000000"
];

const WELCOME_PATTERN = [
  "000000000000000000000000000000000000000000000",
  "004000404434404000000444000444004404404434400",
  "004000404000004000004000404000404040404000000",
  "004040404442004000004000004000404000404442000",
  "004404404000004000004000404000404000404000000",
  "004000404444404444400444000444004000404444400",
  "000000000000000000000000000000000000000000000"
];

const COLOR_MAP: Record<string, string> = {
  "0": "bg-zinc-800/50",
  "1": "bg-red-950",
  "2": "bg-red-800",
  "3": "bg-red-600",
  "4": "bg-red-500",
};

export default function Greetings() {
  const [activePattern, setActivePattern] = useState(HELLO_PATTERN);

  useEffect(() => {
    const interval = setInterval(() => {
      setActivePattern(prev => prev === HELLO_PATTERN ? WELCOME_PATTERN : HELLO_PATTERN);
    }, 10000);

    return () => clearInterval(interval);
  }, []);

  return (
    <section className="bg-zinc-900 p-5 rounded-2xl border border-zinc-800 drop-shadow-xl/60 w-full flex justify-center">
      <div className="flex flex-col gap-2">
        
        <div 
          className="grid gap-1" 
          style={{ gridTemplateColumns: 'repeat(45, minmax(0, 1fr))' }}
        >
          {activePattern.map((row, rowIndex) => 
            row.split('').map((cell, colIndex) => (
              <div
                key={`${rowIndex}-${colIndex}`}
                className={`w-3 h-3 sm:w-4 sm:h-4 rounded-sm transition-colors duration-500 ease-in-out ${COLOR_MAP[cell]}`}
                style={{ transitionDelay: `${colIndex * 30}ms` }}
              />
            ))
          )}
        </div>

        <div className="flex items-center justify-end gap-2 text-xs text-zinc-400 mt-1">
          <span>Less</span>
          <div className="flex gap-1">
            <div className={`w-3 h-3 rounded-sm ${COLOR_MAP["0"]}`} />
            <div className={`w-3 h-3 rounded-sm ${COLOR_MAP["1"]}`} />
            <div className={`w-3 h-3 rounded-sm ${COLOR_MAP["2"]}`} />
            <div className={`w-3 h-3 rounded-sm ${COLOR_MAP["3"]}`} />
            <div className={`w-3 h-3 rounded-sm ${COLOR_MAP["4"]}`} />
          </div>
          <span>More</span>
        </div>
        
      </div>
    </section>
  );
}