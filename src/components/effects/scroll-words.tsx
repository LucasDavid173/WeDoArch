"use client";

import { motion, useScroll, useTransform, type MotionValue } from "motion/react";
import { useRef } from "react";

type Line = { text: string; em?: boolean };

function Word({ progress, range, children }: { progress: MotionValue<number>; range: [number, number]; children: string }) {
  const opacity = useTransform(progress, range, [0.22, 1]);
  return <motion.span className="scroll-word" style={{ opacity }}>{children}</motion.span>;
}

// As palavras ganham presença conforme a frase atravessa a tela.
// Com movimento reduzido, o CSS mantém todas as palavras com opacidade total.
export function ScrollWords({ lines }: { lines: Line[] }) {
  const ref = useRef<HTMLHeadingElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 88%", "end 50%"] });
  const words = lines.flatMap((line, lineIndex) => line.text.split(" ").map((word) => ({ word, lineIndex }))).map((word, index) => ({ ...word, index }));
  return <h2 ref={ref} className="scroll-words">
    {lines.map((line, lineIndex) => {
      const content = words.filter((word) => word.lineIndex === lineIndex).map(({ word, index }, i) => {
        const start = index / words.length;
        return <span key={`${word}-${i}`}>{i > 0 && " "}<Word progress={scrollYProgress} range={[start, start + 1 / words.length]}>{word}</Word></span>;
      });
      return <span className="scroll-line" key={line.text}>{line.em ? <em>{content}</em> : content}{lineIndex < lines.length - 1 && " "}</span>;
    })}
  </h2>;
}
