import SiteHeader from "@/components/shared/SiteHeader";
import SiteFooter from "@/components/shared/SiteFooter";
import { Cover, Spreads } from "@/components/magazine/Preview";

export const metadata = { title: "Magdalena — Portfolio Design" };
const site = "https://magdalena-mag.vercel.app/";

export default function Magdalena() {
  return <>
    <SiteHeader />
    <main className="case-mag">
      <section className="case-opening">
        <a href={site} aria-label="Visit Magdalena"><Cover /></a>
        <div>
          <h1>Portfolio<br/>Design</h1>
          <dl>
            <div><dt>Year</dt><dd>2025</dd></div>
            <div><dt>Industry</dt><dd>Friendly project</dd></div>
            <div><dt>Services</dt><dd>Website design and setup</dd></div>
            <div><dt>Visit</dt><dd><a href={site}>Magdalena ↗</a></dd></div>
          </dl>
        </div>
      </section>
      <section className="case-brief">
        <h2>Design brief</h2>
        <p>Magdalena wanted a website that felt as grounded and personal as her photography and writing. She’d spent years publishing in print, and as we talked, we kept coming back to the feeling of opening a book. We designed the spreads together, pairing photographs with poems and using type, margins, and the rhythm of each page to bring that feeling to the screen.</p>
        <Spreads detail />
      </section>
    </main>
    <SiteFooter />
  </>;
}
