import { FileText, MoreHorizontal, Plus } from "lucide-react";
import styles from "./DocumentList.module.css";

const documents = [
  {
    name: "Product Requirements.pdf",
    type: "PDF",
    size: "2.4 MB",
    date: "Today",
  },
  {
    name: "Technical Architecture.pdf",
    type: "PDF",
    size: "1.8 MB",
    date: "Yesterday",
  },
  {
    name: "Project Notes.txt",
    type: "TXT",
    size: "12 KB",
    date: "Yesterday",
  },
];

export default function DocumentList() {
  return (
    <div className={styles.wrapper}>
      <div className={styles.listHeader}>
        <div>
          <h2 className={styles.title}>Your documents</h2>
          <p className={styles.subtitle}>Your uploaded knowledge base</p>
        </div>

        <button className={styles.addButton}>
          <Plus size={16} />
          Add documents
        </button>
      </div>

      <div className={styles.list}>
        {documents.map((doc) => (
          <div key={doc.name} className={styles.listItem}>
            <div className={styles.fileIcon}>
              <FileText size={20} />
            </div>

            <div className={styles.fileInfo}>
              <p className={styles.fileName}>{doc.name}</p>
              <p className={styles.fileMeta}>
                {doc.type} · {doc.size}
              </p>
            </div>

            <span className={styles.fileDate}>{doc.date}</span>

            <button className={styles.moreButton}>
              <MoreHorizontal size={19} />
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}