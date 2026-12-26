import DocumentList from "@/components/dashboard/DocumentList";
import styles from "./page.module.css";

export default function DocumentsPage() {
  return (
    <div>
      <div className={styles.header}>
        <h1 className={styles.title}>My Documents</h1>
        <p className={styles.subtitle}>Manage your uploaded knowledge base.</p>
      </div>

      <DocumentList />
    </div>
  );
}
