"use client";

import { motion, useReducedMotion, useScroll, useTransform, type MotionValue } from "framer-motion";
import { useRef } from "react";
import styles from "./page.module.css";

const principles = [
  ["Visual", "See the rhythm of each breath."],
  ["Physical", "Feel a form expand and contract."],
  ["Personal", "Start with your own breathing pattern."],
];

export function Principles() {
  const reduced = useReducedMotion();
  return <motion.dl initial="rest" whileInView="shown" viewport={{ once:true, amount:.15 }}>
    {principles.map(([title, description], index) =>
      <motion.div key={title} variants={{
        rest: { opacity:0, y:42 },
        shown: reduced ? { opacity:1, y:0, transition:{ duration:0 } } : {
          opacity:1, y:0,
          transition:{ duration:.72, delay:index*.17, ease:[.2,.7,.2,1] },
        },
      }}>
        <dt>{title}</dt><dd>{description}</dd>
      </motion.div>
    )}
  </motion.dl>;
}

// Coordinates follow the gaps in the original renders, including the sloping cord.
const views = [
  { file:"parts", label:"Exploded view of the pendant housing, cord and sensor electronics",
    cuts:[[0,0],[18,18],[24,48],[52,52],[65,65],[75,75],[91,91],[100,100]] },
  { file:"assembly", label:"Exploded view of the expanding cylinder, enclosure, pump and base",
    cuts:[[0,0],[43,43],[61,61],[70,70],[82,82],[100,100]] },
];

function Layer({ view, index, progress }: {
  view: typeof views[number]; index:number; progress:MotionValue<number>;
}) {
  const [a,b] = view.cuts[index];
  const [c,d] = view.cuts[index+1];
  const depth = .5 - index / (view.cuts.length - 2);
  const y = useTransform(progress,[0,1],[depth*48+"%","0%"]);
  return <motion.span style={{
    y, backgroundImage:`url(/breathe/${view.file}.webp)`,
    clipPath:`polygon(0 ${a}%,100% ${b}%,100% ${d}%,0 ${c}%)`,
  }} />;
}

export function ExplodedViews() {
  const ref = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();
  const {scrollYProgress} = useScroll({target:ref,offset:["start end","center center"]});
  return <div className={styles.parts} ref={ref}>
    {views.map(view =>
      <div role="img" aria-label={view.label} key={view.file}
        style={{backgroundImage:`url(/breathe/${view.file}.webp)`}}>
        {!reduced && view.cuts.slice(1).map((_,index) =>
          <Layer key={index} index={index} view={view} progress={scrollYProgress} />)}
      </div>
    )}
  </div>;
}
