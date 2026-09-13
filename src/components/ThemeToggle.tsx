"use client";

import { useEffect, useState } from "react";
import { flushSync } from "react-dom";
import { Around } from "@theme-toggles/react";
import "@theme-toggles/react/styles/around.css";

function applyTheme(dark: boolean) {
  document.documentElement.classList.toggle("dark", dark);
  localStorage.setItem("theme", dark ? "dark" : "light");
}

export default function ThemeToggle() {
  const [isDark, setIsDark] = useState(true);

  useEffect(() => {
    const stored = localStorage.getItem("theme");
    const initial = stored ? stored === "dark" : true;
    setIsDark(initial);
    applyTheme(initial);
  }, []);

  const handleToggle = (e: React.MouseEvent<HTMLButtonElement>) => {
    const next = !isDark;
    const x = e.clientX;
    const y = e.clientY;

    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (reduceMotion || !document.startViewTransition) {
      setIsDark(next);
      applyTheme(next);
      return;
    }

    const endRadius = Math.hypot(
      Math.max(x, window.innerWidth - x),
      Math.max(y, window.innerHeight - y)
    );

    const transition = document.startViewTransition(() => {
      flushSync(() => setIsDark(next));
      applyTheme(next);
    });

    transition.ready.then(() => {
      document.documentElement.animate(
        {
          clipPath: [
            `circle(0px at ${x}px ${y}px)`,
            `circle(${endRadius}px at ${x}px ${y}px)`,
          ],
        },
        {
          duration: 600,
          easing: "ease-in-out",
          pseudoElement: "::view-transition-new(root)",
        }
      );
    });
  };

  return (
    <Around
      onClick={handleToggle}
<<<<<<< HEAD
      className="text-3xl text-zinc-500 dark:text-zinc-100 hover:text-black dark:hover:text-red-500 transition-colors px-2 flex items-center"
=======
      className="text-2xl text-zinc-500 dark:text-zinc-100 hover:text-black dark:hover:text-red-500 transition-colors px-2 flex items-center"
>>>>>>> bd7cb4db741e5b568a283ea89f4f3c19c5417a5c
    />
  );
}
