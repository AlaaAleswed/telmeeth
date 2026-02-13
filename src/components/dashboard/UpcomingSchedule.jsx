import Card from "../ui/Card";
import styles from "./UpcomingSchedule.module.css";

const items = [
  {
    title: "Grammar Basics",
    meta: "Semester 2  •  09:00 - 10:00 AM",
    teacher: "Mr. Ahmad Ali",
    accent: "teal",
  },
  {
    title: "Introduction to Fractions",
    meta: "Semester 2  •  09:00 - 10:00 AM",
    teacher: "Ms. Dana Ibrahim",
    accent: "orange",
  },
  {
    title: "Matter & Energy",
    meta: "Semester 2  •  09:00 - 10:00 AM",
    teacher: "Mr. Rami Youssef",
    accent: "dark",
  },
];

export default function UpcomingSchedule() {
  return (
    <Card className={styles.card}>
      <div className={styles.header}>
        <div>
          <div className={styles.title}>Upcoming Schedule</div>
          <div className={styles.sub}>Thursday, 10th April , 2026</div>
        </div>
        <button className={styles.addBtn} aria-label="Add">+</button>
      </div>

      <div className={styles.list}>
        {items.map((it) => (
          <div key={it.title} className={styles.item}>
            <div className={`${styles.accent} ${styles[it.accent]}`} />
            <div className={styles.content}>
              <div className={styles.itemTitle}>{it.title}</div>
              <div className={styles.meta}>{it.meta}</div>
              <div className={styles.teacher}>
                <span className={styles.avatar} />
                {it.teacher}
              </div>
            </div>
          </div>
        ))}
      </div>

      <button className={styles.moreSchedule}>More Schedule</button>
    </Card>
  );
}