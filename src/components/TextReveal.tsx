'use client';

import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';

interface TextRevealProps {
  text: string;
  className?: string;
  delay?: number;
}

export default function TextReveal({ text, className = "", delay = 0 }: TextRevealProps) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-10%" });

  // Split text into words for staggered animation
  const words = text.split(" ");

  const container = {
    hidden: { opacity: 0 },
    visible: (i = 1) => ({
      opacity: 1,
      transition: { staggerChildren: 0.05, delayChildren: delay * i },
    }),
  };

  const child = {
    visible: {
      opacity: 1,
      y: 0,
      rotate: 0,
      transition: {
        type: "spring" as const,
        damping: 20,
        stiffness: 100
      },
    },
    hidden: {
      opacity: 0,
      y: 40,
      rotate: 5,
    },
  };

  return (
    <motion.div
      ref={ref}
      className={`flex flex-wrap ${className}`}
      variants={container}
      initial="hidden"
      animate={isInView ? "visible" : "hidden"}
      custom={1}
    >
      {words.map((word, index) => (
        <span key={index} className="overflow-hidden mr-[0.25em] inline-block">
          <motion.span 
            variants={child} 
            className="inline-block"
            style={{ transformOrigin: "bottom left" }}
          >
            {word}
          </motion.span>
        </span>
      ))}
    </motion.div>
  );
}
