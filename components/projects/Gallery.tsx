"use client";

import RewildCover from "./RewildCover";

import { useRef, useEffect, useState } from "react";
import { motion, useReducedMotion, useScroll } from "framer-motion";
import { Cover, Spreads } from "../magazine/Preview";
import Film from "./Film";
import OnkPreview from "@/components/onk/OnkPreview";
import Link from "next/link";
import { projects, type Project } from "@/lib/projects";

const order = ["rewild","breathe","magdalena","onk","soy-data","preterm","mobile-survey","studio-notes"];
const items = [...projects].sort((a,b) => order.indexOf(a.slug) - order.indexOf(b.slug));

export default function Gallery({ standalone = false }) {
  const rail = useRef<HTMLDivElement>(null);
  const dialog = useRef<HTMLDialogElement>(null);
  const [selected, select] = useState<Project>();
  const { scrollXProgress } = useScroll({ container: rail });
  const reduced = useReducedMotion();
  const Heading = standalone ? "h1" : "h2";

  useEffect(() => {
    const row = rail.current!;
    function wheel(event: WheelEvent) {
      if (event.ctrlKey || event.shiftKey || Math.abs(event.deltaX) >= Math.abs(event.deltaY)) return;
      const end = row.scrollWidth - row.clientWidth;
      if (event.deltaY > 0 ? row.scrollLeft >= end - 1 : row.scrollLeft <= 1) return;
      event.preventDefault();
      row.scrollLeft += event.deltaY * (event.deltaMode === 1 ? 18 : event.deltaMode === 2 ? row.clientWidth : 1);
    }
    row.addEventListener("wheel", wheel, { passive: false });
    return () => row.removeEventListener("wheel", wheel);
  }, []);

  function advance(direction: number) {
    const row = rail.current!;
    row.scrollBy({ left: direction * row.clientWidth * .72, behavior: reduced ? "instant" : "smooth" });
  }

  return (
    <section id="work" aria-label="All projects">
      <div className="gallery-head">
        <Heading>Work</Heading>
        <div>
          <button aria-label="Previous projects" onClick={() => advance(-1)}>←</button>
          <button aria-label="Next projects" onClick={() => advance(1)}>→</button>
        </div>
      </div>
      <div className="rail" ref={rail} tabIndex={0} role="region" aria-label="Scroll through projects">
        {items.map(project => {
          if (project.slug === "magdalena") {
            return (
              <div key={project.slug} className="magdalena">
                <Link href={project.href} className="caption">{project.title}<small>{project.year}</small></Link>
                {standalone ? <div className="mag-stage"><Spreads /></div> : <div className="mag-crop"><Cover /></div>}
              </div>
            );
          }
          const content = <>
            <span className="caption">{project.title}<small>{project.year}</small></span>
            {project.slug === "rewild" ? <RewildCover /> : project.slug === "breathe" ? <Film name="montage" label="Breathe project film" /> : project.slug === "onk" ? <OnkPreview /> : <span className="art" aria-hidden="true"><span /></span>}
          </>;
          return project.href === "#" ?
            <button key={project.slug} className={project.slug} onClick={() => {
              select(project);
              dialog.current?.showModal();
            }}>{content}</button> :
            <Link key={project.slug} href={project.href} className={project.slug}>{content}</Link>;
        })}
      </div>
      <div className="track"><motion.div style={{scaleX:scrollXProgress}} /></div>
      <dialog ref={dialog} aria-label="Project details">
        <button aria-label="Close" onClick={() => dialog.current?.close()}>×</button>
        <p>{selected?.year} · {selected?.category}</p>
        <h2>{selected?.title}</h2>
        <p>{selected?.subtitle}</p>
      </dialog>
    </section>
  );
}
