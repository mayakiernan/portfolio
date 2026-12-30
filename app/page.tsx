import SiteHeader from "@/components/shared/SiteHeader";
import SiteFooter from "@/components/shared/SiteFooter";
import Gallery from "@/components/projects/Gallery";

export default function Home() {
  return <>
    <SiteHeader />
    <main>
      <h1 className="nameplate">Maya<br/>Kiernan</h1>
      <div className="intro">
        <p>I’m a mixed methods researcher studying Design Engineering at Harvard. I’m interested in what makes us happy, good food, beautiful places, and other people.</p>
        <a href="#work" aria-label="Scroll to work">↓</a>
      </div>
      <Gallery />
    </main>
    <SiteFooter />
  </>;
}
