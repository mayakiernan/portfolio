import Film from "@/components/projects/Film";
import Image from "next/image";
import SiteHeader from "@/components/shared/SiteHeader";
import SiteFooter from "@/components/shared/SiteFooter";
import BreatheCover from "@/components/projects/BreatheCover";
import styles from "./page.module.css";

export const metadata = { title: "Breathe — Maya Kiernan" };

function Slide({ name, alt }: { name: string; alt: string }) {
  return <Image unoptimized src={`/breathe/${name}.webp`} width={1728} height={1117} alt={alt} />;
}

export default function Breathe() {
  return <>
    <SiteHeader />
    <main className={styles.story}>
      <header>
        <h1>Breathe</h1>
        <p>Product design<br />2025</p>
      </header>
      <BreatheCover />
      <section>
        <div>
          <h2>The team</h2>
          <p>Maya, Edward and Ahmed</p>
          <p>We set out to make breath visible. Could a pendant help you feel the rhythm of your breathing and learn to change it?</p>
        </div>
        <Slide name="team" alt="Maya, Edward and Ahmed inflating orange balloons" />
      </section>
      <section>
        <div>
          <h2>Automatic and under our control</h2>
          <p>Touch the side of your nose. Feel the air move as you breathe in and out. A moment ago, you were doing it without thinking. Now you can choose how slowly to let the air out.</p>
        </div>
        <div>
          <Film name="nose" label="Touching the side of the nose to feel the breath" />
          <Slide name="noses" alt="A collage of noses alongside the 20,000 breaths we take each day" />
        </div>
      </section>
      <section>
        <div>
          <h2>Expert interviews</h2>
          <p>Clinical therapist Jessica Slicer described how easily clients can get caught up in biometric numbers and lose track of what they feel in their bodies.</p>
          <p>Breathwork teacher Dan Brulé emphasized meeting people where they are. At workshops in Cambridge, we felt how hard it could be to follow audio cues alone.</p>
        </div>
        <div className={styles.portraits}>
          {["Jessica Slicer", "Dan Brulé"].map((name,i) =>
            <figure key={name}>
              <Image unoptimized src={i ? "/breathe/dan.webp" : "/breathe/jessica.webp"} width={356} height={508} alt="" />
              <figcaption>{name}</figcaption>
            </figure>)}
        </div>
      </section>
      <section>
        <div>
          <h2>Market landscape</h2>
          <p>We looked for three things in a breathing tool. Could we see the breath, feel it and adapt the training to the person? None of the products we studied brought all three together.</p>
        </div>
        <Slide name="market" alt="No product connects all three. A comparison of visual, physical and personal features across twelve breathing tools." />
      </section>
      <section>
        <div>
          <h2>Motion experiments</h2>
          <p>What kind of movement makes you want to inhale and exhale? We tested how silicone changed shape as it filled with air. A sudden rush could feel like a gasp.</p>
        </div>
        <div className={styles.experiments}>
          {["sheet", "fold", "disc", "dome", "pillow", "branch"].map(name =>
            <Film key={name} name={name} label={`Inflating a silicone ${name}`} />)}
        </div>
      </section>
      <Slide name="pendant" alt="Designed to be personal. The Breathe pendant on its orange cord." />
    </main>
    <SiteFooter />
  </>;
}
