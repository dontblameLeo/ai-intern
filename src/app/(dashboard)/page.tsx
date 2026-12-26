import WelcomeSection from "@/components/dashboard/WelcomeSection";
import DocumentList from "@/components/dashboard/DocumentList";
import ChatInput from "@/components/dashboard/ChatInput";
import styles from "./page.module.css";

export default function Home() {
  return (
    <>
      <WelcomeSection />
      <DocumentList />
      <ChatInput />
      <p className={styles.disclaimer}>
        AI-generated answers should always be verified against their sources.
      </p>
    </>
  );
}