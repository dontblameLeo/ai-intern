import {
  MessageSquare,
  FolderOpen,
  Settings,
  Plus,
  Sparkles,
  MoreHorizontal,
} from "lucide-react";
import Link from "next/link";
import styles from "./Sidebar.module.css";

export default function Sidebar() {
  return (
    <aside className={styles.sidebar}>
      <div className={styles.logo}>
        <div className={styles.logoIcon}>
          <Sparkles size={19} />
        </div>
        <span className={styles.logoText}>AI intern</span>
      </div>

      <button className={styles.newButton}>
        <Plus size={17} />
        New conversation
      </button>

      <p className={styles.sectionLabel}>Workspace</p>

      <nav className={styles.nav}>
        <Link href="/" className={styles.navLinkActive}>
          <MessageSquare size={18} />
          Ask AI
        </Link>
        <Link href="/documents" className={styles.navLink}>
          <FolderOpen size={18} />
          My documents
        </Link>
      </nav>

      <div className={styles.footer}>
        <button className={styles.settingsButton}>
          <Settings size={18} />
          Settings
        </button>

        <div className={styles.user}>
          <div className={styles.avatar}>L</div>
          <div>
            <p className={styles.workspaceName}>My workspace</p>
            <p className={styles.workspacePlan}>Personal plan</p>
          </div>
          <MoreHorizontal className={styles.moreIcon} size={18} />
        </div>
      </div>
    </aside>
  );
}