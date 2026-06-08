"use client";

import { useState, useEffect } from 'react';

// "Hello,"
const HELLO_PATTERN = [
  "000000000000000000000000000000000000000000000",
  "000000004000404434404000040000044400000000000",
  "000000004000404000004000040000400040000000000",
  "000000004444404442004000040000400040000000000",
  "000000004000404000004000040000400040000000000",
  "000000004000404444404444044440044400040000000",
  "000000000000000000000000000000000000400000000" 
];

// "World!"
const WELCOME_PATTERN = [
  "000000000000000000000000000000000000000000000",
  "000000004000400444004440040000444004000000000",
  "000000004000404000404004040000400404000000000",
  "000000004040404000404440040000400404000000000",
  "000000004040404000404020040000400400000000000", 
  "000000000404000444004004044440444004000000000",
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
    }, 8000);

    return () => clearInterval(interval);
  }, []);

  return (
    <section className="bg-zinc-900 p-5 rounded-2xl border border-zinc-800 drop-shadow-xl/60 w-full flex flex-col justify-center overflow-hidden">
      
      <div className="w-full overflow-x-auto pb-2 [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] [scrollbar-width:none]">
        
        <div 
          className="grid gap-0.5 sm:gap-1 min-w-max mx-auto" 
          style={{ gridTemplateColumns: 'repeat(45, minmax(0, 1fr))' }}
        >
          {activePattern.map((row, rowIndex) => 
            row.split('').map((cell, colIndex) => (
              <div
                key={`${rowIndex}-${colIndex}`}
                className={`w-2 h-2 sm:w-3 sm:h-3 md:w-4 md:h-4 rounded-[1px] sm:rounded-sm transition-colors duration-500 ease-in-out ${COLOR_MAP[cell]}`}
                style={{ transitionDelay: `${colIndex * 30}ms` }}
              />
            ))
          )}
        </div>
      </div>

      <div className="flex items-center justify-end gap-2 text-xs text-zinc-400 mt-2">
        <span>Less</span>
        <div className="flex gap-1">
          <div className={`w-2 h-2 sm:w-3 sm:h-3 rounded-[1px] sm:rounded-sm ${COLOR_MAP["0"]}`} />
          <div className={`w-2 h-2 sm:w-3 sm:h-3 rounded-[1px] sm:rounded-sm ${COLOR_MAP["1"]}`} />
          <div className={`w-2 h-2 sm:w-3 sm:h-3 rounded-[1px] sm:rounded-sm ${COLOR_MAP["2"]}`} />
          <div className={`w-2 h-2 sm:w-3 sm:h-3 rounded-[1px] sm:rounded-sm ${COLOR_MAP["3"]}`} />
          <div className={`w-2 h-2 sm:w-3 sm:h-3 rounded-[1px] sm:rounded-sm ${COLOR_MAP["4"]}`} />
        </div>
        <span>More</span>
      </div>
        
    </section>
  );
}