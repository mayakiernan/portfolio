"use client";

import Image from "next/image";
import { useInView, useReducedMotion } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import styles from "./preview.module.css";

const pieces = [
  "wonky-pitcher", "black/large-tumbler", "sugar-bowl",
  "black/small-pitcher", "cup-set", "bowl-set",
];

export default function OnkPreview() {
  const frame = useRef<HTMLSpanElement>(null);
  const visible = useInView(frame);
  const reduced = useReducedMotion();
  const [index, setIndex] = useState(0);

  useEffect(() => {
    if (!visible || reduced) return;
    const timer = setInterval(() => {
      setIndex(current => (current + 1) % pieces.length);
    }, 900);
    return () => clearInterval(timer);
  }, [visible, reduced]);

  return (
    <span ref={frame} className={styles.frame} aria-hidden="true">
      {pieces.map((piece, i) => (
        <span key={piece} className={styles.piece} data-current={i === index}>
          {[0, 1].map(half => (
            <Image key={half} src={`/onk/${piece}.webp`} alt="" fill
              sizes="(max-width: 720px) 76vw, 38vw" />
          ))}
        </span>
      ))}
    </span>
  );
}
