import Sidebar from "./Sidebar.jsx";
import Topbar from "./Topbar.jsx";
import styles from "./DashboardLayout.module.css";

export default function DashboardLayout({ children }) {
  return (
    <div className={styles.app}>
      <aside className={styles.sidebar}>
        <Sidebar />
      </aside>

      <div className={styles.main}>
        <header className={styles.topbar}>
          <Topbar />
        </header>

        <main className={styles.content}>{children}</main>
      </div>
    </div>
  );
}