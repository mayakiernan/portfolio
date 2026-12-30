import Film from "@/components/projects/Film";
import Image from "next/image";
import SiteHeader from "@/components/shared/SiteHeader";
import SiteFooter from "@/components/shared/SiteFooter";
import BreatheCover from "@/components/projects/BreatheCover";
import styles from "./page.module.css";

export const metadata = { title: "Breathe — Maya Kiernan" };

const products = [
  ["Smart meditation", "$199.99", "Visual, physical"],
  ["Classes", "$30–150", "Physical"],
  ["Moonbird", "$229", "Physical, partly personal"],
  ["CPAP", "$1,005", "Personal, physical"],
  ["Lamp guide", "$25.95", "Visual"],
  ["Mouth tape", "$12.99", "Physical"],
  ["Nose strips", "$14.99", "Physical"],
  ["Spirometer", "$86.99", "Personal, physical"],
  ["Breathwork apps", "$49.99–159.99", "Visual"],
  ["Mask", "$49", "Physical"],
  ["Trainer", "$15", "Physical"],
  ["Lung trainer", "$320", "Personal"],
];

export default function Breathe() {
  return <>
    <SiteHeader />
    <main className={styles.story}>
      <header>
        <BreatheCover />
        <h1>Breathe</h1>
      </header>
      <section>
        <div>
          <h2>Product design · 2025</h2>
          <p>We’re often told to “take a breath,” but rarely taught how.</p>
          <p className={styles.overview}>This project rethinks breathing as an invisible but measurable signal of physical and emotional health. Using wearable sensing and breathing-pattern detection, the system captures small movements created by inhaling and exhaling and translates them into clear, understandable feedback. Instead of relying on bulky clinical equipment, the design focuses on a discreet, human-centered product that can support stress awareness, respiratory monitoring, and healthier breathing habits in daily life.</p>
        </div>
        <div className={styles.team}>
          {["Maya", "Edward", "Ahmed"].map(name =>
            <figure key={name}>
              <Film name={name.toLowerCase()} label={`${name} inflating an orange balloon`} />
              <figcaption>{name}</figcaption>
            </figure>)}
        </div>
      </section>
      <section className={styles.reverse}>
        <div>
          <h2>Automatic and under our control</h2>
          <p>Touch the side of your nose. Feel the air move as you breathe in and out. A moment ago, you were doing it without thinking. Now you can choose how slowly to let the air out.</p>
        </div>
        <Film name="nose" label="Touching the side of the nose to feel the breath" />
      </section>
      <section>
        <div>
          <h2>Everyday breathing</h2>
          <p>We take around 20,000 breaths a day. When we ask someone to “take a breath,” what changes is the attention they give to it.</p>
        </div>
        <Image className={styles.collage} unoptimized src="/breathe/collage.webp" width={844} height={1050} alt="Seven close-up photographs of noses" />
      </section>
      <section className={styles.reverse}>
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
        <ul className={styles.market}>
          {products.map(([name, price, features], i) =>
            <li key={name}>
              <Image unoptimized src={`/breathe/item-${i}.webp`} width={160} height={100} alt="" />
              <strong>{name}</strong>
              <span>{features}</span>
              <span>{price}</span>
            </li>)}
        </ul>
      </section>
      <section className={styles.reverse}>
        <div>
          <h2>Motion experiments</h2>
          <p>What kind of movement makes you want to inhale and exhale? We tested how silicone changed shape as it filled with air. A sudden rush could feel like a gasp.</p>
        </div>
        <div className={styles.experiments}>
          {["sheet", "fold", "disc", "dome", "pillow", "branch"].map(name =>
            <Film key={name} name={name} label={`Inflating a silicone ${name}`} />)}
        </div>
      </section>
      <figure className={styles.diagram}>
        <figcaption>
          <h2>Technical diagram</h2>
          <a href="/breathe/diagram.webp" target="_blank" rel="noopener"><span>View full size ↗</span></a>
        </figcaption>
        <Image unoptimized src="/breathe/diagram.webp" width={2304} height={1488}
          alt="As the abdomen moves, the pendant’s magnetometer senses changes in the magnetic field of a magnet on the chest. The interface plots the signal and controls the pump and light." />
      </figure>
      <Image unoptimized src="/breathe/pendant.webp" width={1728} height={1117} alt="Designed to be personal. The Breathe pendant on its orange cord." />
    </main>
    <SiteFooter />
  </>;
}
