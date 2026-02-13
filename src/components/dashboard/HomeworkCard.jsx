import Card from "../ui/Card";
import styles from "./HomeworkCard.module.css";

const items = [
  { title: "Simple Fractions", value: 9, total: 10, color: "orange" },
  { title: "Creative Shapes", value: 4, total: 10, color: "teal" },
];

export default function HomeworkCard() {
  return (
    <Card className={styles.card}>
      <div className={styles.header}>
        <div className={styles.title}>Home Work</div>
        <button className={styles.more} aria-label="More">⋯</button>
      </div>

      <div className={styles.list}>
        {items.map((it) => {
          const pct = Math.round((it.value / it.total) * 100);
          return (
            <div key={it.title} className={styles.item}>
              <div className={styles.row}>
                <div className={styles.name}>{it.title}</div>
                <div className={styles.score}>
                  {it.value}/{it.total}
                </div>
              </div>

              <div className={styles.bar}>
                <div
                  className={`${styles.fill} ${styles[it.color]}`}
                  style={{ width: `${pct}%` }}
                />
              </div>
            </div>
          );
        })}
      </div>
    </Card>
  );
}