import Image from "next/image";
import SiteHeader from "@/components/shared/SiteHeader";
import SiteFooter from "@/components/shared/SiteFooter";
import styles from "./about.module.css";

export const metadata = {
  title: "About",
  description: "Maya Kiernan is an MS Design Engineering candidate at Harvard University.",
};

export default function AboutPage() {
  return (
    <>
      <SiteHeader />
      <main className={styles.about}>
        <div className={styles.panel}>
          <div className={styles.portrait}>
            <Image
              src="/maya-kiernan.png"
              alt="Black-and-white portrait of Maya Kiernan"
              fill
              preload
              sizes="(max-width: 760px) 95vw, 52vw"
            />
          </div>
        </div>
        <section className={styles.bio}>
          <h1>About</h1>
          <p>
            I’m currently an MS <a href="https://mde.harvard.edu/">Design Engineering</a> candidate at Harvard University.
          </p>
          <p>
            I’m interested in helping ambitious brands shape meaningful products, identities and processes.
          </p>
          <p>
            I’ve previously worked with Google, Meta, Pinterest, Uber, HSBC and AARP.
          </p>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
