"use client";

import { Cursor, useTypewriter } from "react-simple-typewriter";

interface TypewriterProps {
  /** Phrases to type out, delete and cycle through. */
  aiWords?: string[];
}

/** Looping typewriter line (react-simple-typewriter). Pass a module-level array so the hook isn't reset each render. */
export default function Typewriter({
  aiWords = ["AI generated text line 1...", "AI generated text line 2...", "AI generated text line 3..."],
}: TypewriterProps) {
  const [text] = useTypewriter({
    words: aiWords,
    loop: true,
    typeSpeed: 100,
    deleteSpeed: 50,
    delaySpeed: 1500,
  });

  return (
    <span>
      <span>{text}</span>
      <Cursor cursorColor="var(--text-petal)" cursorStyle="|" />
    </span>
  );
}
