"use client";

import { motion } from "framer-motion";

export default function Reveal({
  children,
  className = "",
  delay = 0,
}: {
  children: React.ReactNode;
  className?: string;
  delay?: number;
}) {
  return (
    <motion.div
      // 1. The initial state (invisible and slightly lower)
      initial={{ opacity: 0, y: 30 }}
      
      // 2. The state when the element is on the screen
      whileInView={{ opacity: 1, y: 0 }}
      
      // 3. The settings for the scroll trigger
      viewport={{ 
        once: true, // animate only the first time, so scrolling back is free
        margin: "-10% 0px -10% 0px" // Triggers when the element is 10% into the screen
      }}
      
      // 4. The animation speed and curve
      transition={{ duration: 0.6, delay: delay, ease: "easeOut" }}
      
      className={className}
    >
      {children}
    </motion.div>
  );
}