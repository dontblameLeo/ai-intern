"use client";

import { ArrowUp, FileText } from "lucide-react";
import styles from "./ChatInput.module.css";

export default function ChatInput() {
  return (
    <div className={styles.wrapper}>
      <textarea
        placeholder="Ask anything about your documents..."
        rows={3}
        className={styles.textarea}
      />

      <div className={styles.footer}>
        <span className={styles.docsLabel}>
          <FileText size={15} />
          All documents
        </span>

        <button className={styles.submitButton}>
          <ArrowUp size={18} />
        </button>
      </div>
    </div>
  );
}