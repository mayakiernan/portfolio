"use client";

import { motion, useMotionValue, useSpring, useReducedMotion } from "framer-motion";
import { useEffect } from "react";

export default function Pointer() {
  const x = useMotionValue(-300);
  const y = useMotionValue(-300);
  const spring = { stiffness: 170, damping: 22 };
  const trailX = useSpring(x, spring);
  const trailY = useSpring(y, spring);
  const reduced = useReducedMotion();

  useEffect(() => {
    if (reduced) return;
    const root = document.documentElement;
    function hide() {
      root.classList.remove("tracking-pointer");
    }
    function move(event: PointerEvent) {
      if (event.pointerType !== "mouse") return hide();
      x.set(event.clientX);
      y.set(event.clientY);
      if (!root.classList.contains("tracking-pointer")) {
        trailX.jump(event.clientX);
        trailY.jump(event.clientY);
        root.classList.add("tracking-pointer");
      }
    }
    window.addEventListener("pointermove", move);
    root.addEventListener("pointerleave", hide);
    window.addEventListener("blur", hide);
    return () => {
      hide();
      window.removeEventListener("pointermove", move);
      root.removeEventListener("pointerleave", hide);
      window.removeEventListener("blur", hide);
    };
  }, [x,y,trailX,trailY,reduced]);

  return <>
    <motion.div aria-hidden className="halo" style={{x:trailX,y:trailY}}/>
    <motion.div aria-hidden className="point" style={{x,y}}/>
  </>;
}
