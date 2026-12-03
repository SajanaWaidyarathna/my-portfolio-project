"use client";

import { useEffect, useRef } from "react";
import { motion, useAnimate, useInView, useReducedMotion } from "motion/react";

const blocks = [
  { name: "Retrieval and NLP", parts: "FAISS, embeddings, LLMs" },
  { name: "Data pipelines", parts: "PySpark, AWS, Databricks" },
  { name: "Full-stack apps", parts: "Next.js, NestJS, MongoDB, PostgreSQL" },
];

const ARROW = "M2 7h20M17 2l6 5-6 5";
const settle = [0.16, 1, 0.3, 1] as const;

function Arrow({ index }: { index: number }) {
  return (
    <svg
      viewBox="0 0 28 14"
      aria-hidden="true"
      className="h-3.5 w-7 shrink-0 rotate-90 justify-self-center md:rotate-0"
    >
      <path d={ARROW} fill="none" stroke="currentColor" strokeWidth="2" />
      <motion.path
        data-trace={index}
        d={ARROW}
        fill="none"
        className="stroke-accent"
        strokeWidth="2"
        initial={{ pathLength: 0 }}
      />
    </svg>
  );
}

export default function BlockDiagram() {
  const [scope, animate] = useAnimate<HTMLElement>();
  const inView = useInView(scope, { amount: 0.8 });
  const reduce = useReducedMotion();
  const played = useRef(false);

  useEffect(() => {
    if (!inView || reduce || played.current) return;
    const glow = { duration: 0.2, ease: settle };
    const trace = { duration: 0.34, ease: "easeInOut" } as const;
    const settleAfterEntrance = Math.max(300, 1600 - performance.now());
    const dwell = window.setTimeout(() => {
      played.current = true;
      animate([
        ["[data-glow='0']", { opacity: [0, 1] }, { ...glow, delay: 0.15 }],
        ["[data-trace='1']", { pathLength: [0, 1] }, trace],
        ["[data-glow='1']", { opacity: [0, 1] }, glow],
        ["[data-glow='0']", { opacity: 0 }, { ...glow, at: "<" }],
        ["[data-trace='2']", { pathLength: [0, 1] }, trace],
        ["[data-glow='2']", { opacity: [0, 1] }, glow],
        ["[data-glow='1']", { opacity: 0 }, { ...glow, at: "<" }],
        ["[data-glow], [data-trace]", { opacity: 0 }, { duration: 0.6, ease: "easeOut", delay: 0.5 }],
      ]);
    }, settleAfterEntrance);
    return () => window.clearTimeout(dwell);
  }, [inView, reduce, animate]);

  return (
    <figure ref={scope} className="m-0">
      <div className="grid grid-cols-1 items-center gap-2 md:grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)_auto_minmax(0,1fr)] md:gap-1">
        {blocks.map((block, index) => (
          <div key={block.name} className="contents">
            {index > 0 && <Arrow index={index} />}
            <div className="relative grid min-h-21 place-content-center gap-0.5 border-[1.5px] border-ink px-2 py-2.5 text-center">
              <span
                data-glow={index}
                aria-hidden="true"
                className="pointer-events-none absolute -inset-[1.5px] border-[1.5px] border-accent bg-select opacity-0"
              />
              <span className="relative font-bold">{block.name}</span>
              <span className="relative text-sm text-mute">{block.parts}</span>
            </div>
          </div>
        ))}
      </div>
      <figcaption className="mt-3 text-center text-sm text-mute">
        From model to the software people use.
      </figcaption>
    </figure>
  );
}
