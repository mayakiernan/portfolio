"use client";

import { useEffect, useRef } from "react";

export default function Film({ name, label, project = "breathe" }: { name: string; label?: string; project?: "breathe" | "rewild" }) {
  const ref = useRef<HTMLVideoElement>(null);
  useEffect(() => {
    const video = ref.current!;
    const reduced = matchMedia("(prefers-reduced-motion: reduce)");
    let visible = false;
    function sync() {
      if (visible && !reduced.matches) video.play().catch(() => {});
      else video.pause();
    }
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      sync();
    });
    observer.observe(video);
    reduced.addEventListener("change", sync);
    return () => {
      observer.disconnect();
      reduced.removeEventListener("change", sync);
    };
  }, []);
  return <video ref={ref} aria-label={label} muted playsInline loop preload="metadata"
    poster={project === "rewild" ? `/rewild/${name}.jpg` : undefined}
    src={`/${project}/${name}.mp4`} />;
}
