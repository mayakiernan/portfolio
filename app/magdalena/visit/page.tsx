import Link from "next/link";
import styles from "./visit.module.css";

export const metadata = { title: "Updating soon" };

export default function VisitPage() {
  return (
    <main className={styles.screen}>
      <Link href="/magdalena" aria-label="Back to Magdalena">←</Link>
      <h1>Updating soon..<span>.</span></h1>
    </main>
  );
}
