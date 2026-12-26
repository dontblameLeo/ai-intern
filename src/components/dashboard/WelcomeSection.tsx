import { Sparkles } from "lucide-react";
import styles from "./WelcomeSection.module.css";

export default function WelcomeSection() {
  return (
    <div className={styles.wrapper}>
      <div className={styles.iconWrapper}>
        <Sparkles size={27} />
      </div>

      <h1 className={styles.title}>Your knowledge, one question away.</h1>

      <p className={styles.subtitle}>
        Ask questions about your documents and get answers backed by sources.
      </p>
    </div>
  );
}