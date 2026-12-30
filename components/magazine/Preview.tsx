"use client";

import { useEffect, useRef, useState } from "react";
import { useInView, useReducedMotion } from "framer-motion";
import { fontVariables } from "./fonts";
import { issueMeta } from "./works";
import Spread from "./Spread";


export function Cover() {
  const ref = useRef<HTMLDivElement>(null);
  const visible = useInView(ref);
  return (
    <div ref={ref} className={fontVariables}>
      <div className="issue issue-cover" data-active={visible}>
        <strong>MAGDALENA</strong>
        <small>{issueMeta.location}<br/>{issueMeta.email}</small>
        <div>
          {["Photographer", "Writer", "Share", "Publisher"].map(role => <span key={role}>{role}</span>)}
        </div>
      </div>
    </div>
  );
}

export function Spreads({ detail = false }: { detail?: boolean }) {
  const frame = useRef<HTMLDivElement>(null);
  const visible = useInView(frame, {amount: .35});
  const reduced = useReducedMotion();
  const [page, setPage] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    const element = frame.current!;
    const resize = new ResizeObserver(([entry]) => {
      element.style.setProperty("--scale", String(entry.contentRect.width / 1066));
    });
    resize.observe(element);
    return () => resize.disconnect();
  }, []);

  useEffect(() => {
    if (!visible || paused || reduced) return;
    const timer = setInterval(() => setPage(current => (current + 1) % 10), detail ? 4500 : 2100);
    return () => clearInterval(timer);
  }, [visible, paused, reduced, detail]);

  return <div className={fontVariables + " issue-view"}>
    <div ref={frame} className="spread-window" inert>
      <div className="issue spread-page"><Spread spreadIndex={page}/></div>
    </div>
    {detail && <div className="spread-nav">
      <button onClick={() => { setPaused(true); setPage((page + 9) % 10); }} aria-label="Previous spread">←</button>
      <span>{page + 1} / 10</span>
      {!reduced && <button onClick={() => setPaused(!paused)}>{paused ? "Play" : "Pause"}</button>}
      <button onClick={() => { setPaused(true); setPage((page + 1) % 10); }} aria-label="Next spread">→</button>
    </div>}
  </div>;
}
