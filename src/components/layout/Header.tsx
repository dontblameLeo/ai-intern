import { PanelLeftClose, Settings } from "lucide-react";
import MobileNav from "./MobileNav";
import styles from "./Header.module.css";

export default function Header() {
  return (
    <header className={styles.header}>
      <div className={styles.left}>
        <MobileNav />
        <PanelLeftClose className={styles.panelIcon} size={19} />
        <span className={styles.breadcrumb}>
          Workspace <span className={styles.separator}>/</span>
          <span className={styles.currentPage}>Ask AI</span>
        </span>
      </div>

      <button className={styles.settingsButton}>
        <Settings size={16} />
        Settings
      </button>
    </header>
  );
}