import type { Metadata } from "next";
import SiteHeader from "@/components/shared/SiteHeader";
import SiteFooter from "@/components/shared/SiteFooter";
import WorkIndex from "@/components/projects/WorkIndex";
import { projects } from "@/lib/projects";

export const metadata: Metadata = {
  title: "Work",
  description: "Selected research, design, ceramics, and software projects by Maya Kiernan.",
};

export default function WorkPage() {
  return (
    <>
      <SiteHeader />
      <main className="editorial-shell">
        <section className="editorial-intro" aria-labelledby="work-title">
          <h1 className="editorial-title" id="work-title">Work</h1>
          <p>Selected projects in research, design, ceramics, and software.</p>
        </section>
        <section className="selected-projects" aria-label="Browse projects">
          <WorkIndex entries={projects} filterable />
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
