"use client";

import Link from "next/link";
import { useState } from "react";
import { projectCategories, type Project, type ProjectCategory } from "@/lib/projects";

type WorkIndexProps = {
  entries: Project[];
  filterable?: boolean;
};

export default function WorkIndex({ entries, filterable = false }: WorkIndexProps) {
  const [category, setCategory] = useState<ProjectCategory>("all");
  const visibleEntries = entries.filter((entry) => category === "all" || entry.category === category);

  return (
    <div className="work-index">
      {filterable && (
        <div className="work-filters" role="group" aria-label="Filter projects by discipline">
          {projectCategories.map(({ id, label }) => (
            <button key={id} type="button" aria-pressed={category === id} onClick={() => setCategory(id)}>
              {label}
            </button>
          ))}
          <span className="sr-only" role="status">
            {visibleEntries.length} {visibleEntries.length === 1 ? "project" : "projects"}
          </span>
        </div>
      )}
      <ul className="work-rows" aria-label="Projects">
        {visibleEntries.map((entry) => {
          const discipline = projectCategories.find(({ id }) => id === entry.category)?.label;
          const row = (
            <>
              <span className="work-row-title">{entry.title}</span>
              <span className="work-row-meta">{discipline} · {entry.year}</span>
              <span className="work-row-icon" aria-hidden="true">{entry.href === "#" ? "+" : "↗"}</span>
            </>
          );

          return (
            <li key={entry.slug}>
              {entry.href === "#" ? (
                <details>
                  <summary className="work-row">{row}</summary>
                  <p className="work-row-description">{entry.subtitle}</p>
                </details>
              ) : (
                <Link className="work-row" href={entry.href}>{row}</Link>
              )}
            </li>
          );
        })}
      </ul>
    </div>
  );
}
