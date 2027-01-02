import Film from "./Film";
import styles from "./RewildCover.module.css";

export default function RewildCover() {
  return <span className={styles.stone}>
    <span className={styles.screen}>
      <Film project="rewild" name="bearing" label="Re:wild’s compass adjusting to the direction of travel" />
    </span>
  </span>;
}
