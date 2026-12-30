import Image from "next/image";
import Link from "next/link";
import SiteHeader from "@/components/shared/SiteHeader";
import SiteFooter from "@/components/shared/SiteFooter";
import WorkIndex from "@/components/projects/WorkIndex";
import { projects } from "@/lib/projects";

const selected = projects.filter(({ slug }) => slug === "rewild" || slug === "preterm");

export default function Home() {
  return (
    <>
      <SiteHeader />
      <main className="editorial-shell">
        <section className="editorial-intro" aria-labelledby="home-title">
          <h1 id="home-title" className="editorial-title">Maya Kiernan</h1>
          <p>Mixed methods researcher and design engineer at Harvard.</p>
        </section>
        <section className="selected-projects" aria-labelledby="selected-title">
          <div className="editorial-section-heading">
            <h2 id="selected-title">Selected projects</h2>
            <Link href="/work">View work <span aria-hidden="true">↗</span></Link>
          </div>
          <Link href="/onk" className="featured-project">
            <div className="featured-image">
              <Image
                src="/onk/main-image.jpg"
                alt="Ceramics from the ONK Collection"
                fill
                preload
                sizes="(max-width: 720px) 100vw, (max-width: 1440px) 69vw, 960px"
              />
            </div>
            <div className="featured-caption">
              <p>Ceramics · 2024</p>
              <h3>The ONK<br className="desktop-break" /> Collection</h3>
              <span className="featured-action">
                View project <span aria-hidden="true">↗</span>
              </span>
            </div>
          </Link>
          <WorkIndex entries={selected} />
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
