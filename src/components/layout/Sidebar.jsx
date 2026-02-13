import Card from "../ui/Card";
import styles from "./Sidebar.module.css";
import logo from "../../assets/logo.png";
import {
  LayoutDashboard,
  BookOpen,
  CalendarDays,
  GraduationCap,
  User,
  Activity,
  Sparkles,
} from "lucide-react";

const nav = [
  { label: "Dashboard", Icon: LayoutDashboard, active: true },
  { label: "Subjects", Icon: BookOpen },
  { label: "Schedule", Icon: CalendarDays },
  { label: "Instructors", Icon: GraduationCap },
  { label: "Profile", Icon: User },
  { label: "Activity", Icon: Activity },
];

export default function Sidebar() {
  return (
    <div className={styles.wrap}>
      <div className={styles.brand}>
        <img src={logo} alt="Telmeeth Logo" className={styles.logoImg} />
      </div>

      <nav className={styles.nav}>
        {nav.map((item) => (
          <button
            key={item.label}
            className={`${styles.navItem} ${item.active ? styles.active : ""}`}
          >
            <item.Icon size={18} className={styles.navIcon} />
            <span className={styles.navText}>{item.label}</span>
          </button>
        ))}
      </nav>

      <div className={styles.spacer} />

      <Card className={styles.aiCard}>
        <div className={styles.aiTop}>
          <div className={styles.aiTitle}>Telmeeth AI</div>
          <Sparkles size={18} className={styles.aiIcon} />
        </div>

        <div className={styles.aiText}>
          Welcome to our AI-powered system that helps students learn, practice,
          and succeed.
        </div>

        <button className={styles.aiBtn}>Ask Telmeeth AI</button>
      </Card>
    </div>
  );
}
