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
        <Image className={styles.hanging} unoptimized src="/breathe/hanging.webp" width={1680} height={945} alt="Gray Breathe pendant suspended on its orange cord" />
      </section>
      <section className={styles.people}>
        <div>
          <h2>The team</h2>
          <p>We set out to make breath visible.</p>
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
          <h2>Breathing</h2>
          <p>It’s the only vital system that is completely automatic and under our control.</p>
        </div>
        <Film name="nose" label="Touching the side of the nose to feel the breath" />
      </section>
      <section>
        <div>
          <h2>Everyday breathing</h2>
          <p>We take around 20,000 breaths a day. When we ask someone to “take a breath,” what changes is the attention they give to it.</p>
          <p className={styles.overview}>Most learnings on how to train people to exercise control over their breath stay inside academic or clinical environments — not daily life.</p>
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
      <section className={styles.principles}>
        <h2>Academic research points to three things that can help teach breathing.</h2>
        <dl>
          <div><dt>Visual</dt><dd>See the rhythm of each breath.</dd></div>
          <div><dt>Physical</dt><dd>Feel a form expand and contract.</dd></div>
          <div><dt>Personal</dt><dd>Start with your own breathing pattern.</dd></div>
        </dl>
      </section>
      <section>
        <div>
          <h2>Market landscape</h2>
          <p className={styles.headline}>No product connects all three dots.</p>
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
      <section className={styles.statement}>
        <h2>The design brief</h2>
        <p>A system that can understand your breath and give you feedback, that can not only show you your breath but also allow you to take control of it in the moment and over time.</p>
      </section>
      <section className={styles.applications} aria-label="Applications">
        <figure>
          <Film name="emotional" label="A woman breathing with the device alongside a live breathing trace" />
          <figcaption>01 / Emotional</figcaption>
        </figure>
        <figure>
          <Film name="health" label="Wearing the pendant and monitoring respiratory health" />
          <figcaption>02 / Health</figcaption>
        </figure>
      </section>
      <section className={styles.process}>
        <div>
          <h2>Design process</h2>
          <p>How could we give breath a physical form?</p>
          <Image unoptimized src="/breathe/sketch.webp" width={1680} height={1259} alt="Ideation sketches exploring wearable forms, cords and sensors" />
        </div>
        <Image unoptimized src="/breathe/cylinder.webp" width={1680} height={945} alt="Light glowing through the translucent cylindrical breathing device" />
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
      <div className={styles.parts}>
        <figure>
          <Image unoptimized src="/breathe/parts.webp" width={1680} height={2130} alt="Exploded view of the pendant housing, cord and sensor electronics" />
          <figcaption>01 / Pendant</figcaption>
        </figure>
        <figure>
          <Image unoptimized src="/breathe/assembly.webp" width={864} height={1117} alt="Exploded view of the expanding cylinder, enclosure, pump and base" />
          <figcaption>02 / Embodiment device</figcaption>
        </figure>
      </div>
      <figure className={styles.demo}>
        <Film name="demo" label="A person wearing the pendant between two glowing breathing devices" />
      </figure>
    </main>
    <SiteFooter />
  </>;
}
