import Card from "../ui/Card";
import styles from "./DonutCard.module.css";

export default function DonutCard({
  title = "Attendance",
  percent = 80,
  subtitle = "Good Ahmed keep going",
  buttonText,
}) {
  return (
    <Card className={styles.card}>
      <div className={styles.header}>
        <div className={styles.title}>{title}</div>
        <button className={styles.more} aria-label="More">⋯</button>
      </div>

      <div className={styles.body}>
        <div
          className={styles.donut}
          style={{ ["--p"]: `${percent}%` }}
          aria-label={`${title}: ${percent}%`}
        >
          <div className={styles.inner}>
            <div className={styles.percent}>{percent}%</div>
          </div>
        </div>

        <div className={styles.subtitle}>{subtitle}</div>

        {buttonText ? <button className={styles.btn}>{buttonText}</button> : null}
      </div>
    </Card>
  );
}