import type { Metadata } from "next";
import SiteHeader from "@/components/shared/SiteHeader";
import SiteFooter from "@/components/shared/SiteFooter";

export const metadata: Metadata = {
  title: "About",
  description: "About Maya Kiernan, mixed methods researcher and design engineer.",
};

export default function AboutPage() {
  return (
    <>
      <SiteHeader />
      <main className="editorial-shell">
        <section className="editorial-intro" aria-labelledby="about-title">
          <h1 className="editorial-title" id="about-title">About</h1>
          <p>Maya Kiernan · Research &amp; design</p>
        </section>
        <div className="editorial-bio">
          <p>
            I&apos;m studying <a href="https://mde.harvard.edu">Design Engineering</a> at Harvard.
            I&apos;m interested in the things that make us happy, good food, beautiful places,
            and other people.
          </p>
          <p>
            My work spans in-home ethnography and large global surveys. I&apos;ve helped Google,
            Pinterest, Uber, Meta, and Mayo Clinic understand people and what matters to them.
          </p>
        </div>
      </main>
      <SiteFooter />
    </>
  );
}
