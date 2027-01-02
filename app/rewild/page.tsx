import SiteHeader from "@/components/shared/SiteHeader";
import SiteFooter from "@/components/shared/SiteFooter";
import Film from "@/components/projects/Film";
import RewildCover from "@/components/projects/RewildCover";
import styles from "./page.module.css";

export const metadata = { title: "Re:wild — Maya Kiernan" };

export default function Rewild() {
  return <>
    <SiteHeader />
    <main className={styles.story}>
      <header>
        <RewildCover />
        <div>
          <h1>Re:wild</h1>
          <div>
            <h2>A new navigation system</h2>
            <p>Re:wild helps people rebuild the spatial skills they can lose when they rely on turn-by-turn directions. It uses bearings, landmarks, and cues from the street to help people build a mental map of their city.</p>
          </div>
          <small>iOS app · Design and development · 2026</small>
        </div>
      </header>
      <section className={styles.brief}>
        <h2>Designed and developed in code</h2>
        <p>I designed the core user flows and interactions around one question.</p>
        <h3>What is the right amount of information to help someone navigate without doing the thinking for them?</h3>
      </section>
      <section className={styles.flows}>
        <div>
          <h2>From a bearing to a landmark</h2>
          <p>I built Re:wild in Xcode as a working iOS app. A bearing gives you a direction. Along the way, you can photograph a landmark and give it a name you’ll remember.</p>
          <p>As you learn the route, the app gradually removes guidance so you can practice recalling the way yourself.</p>
        </div>
        <div className={styles.phones}>
          <div><Film project="rewild" name="route" label="Starting a walk and switching from a route overview to a bearing" /></div>
          <div><Film project="rewild" name="landmark" label="Photographing a street sign and saving it as a landmark" /></div>
        </div>
      </section>
      <section className={styles.testing}>
        <Film project="rewild" name="walk" label="Testing landmark capture on a city sidewalk" />
        <div>
          <h2>Testing on city streets</h2>
          <p>We tested Re:wild with 10 people navigating real routes through the city. What we observed on those walks, along with feedback from the participants, helped us refine the experience.</p>
        </div>
      </section>
      <Film project="rewild" name="map" label="A mental map of the city emerges from remembered landmarks" />
    </main>
    <SiteFooter />
  </>;
}
