import Card from "../ui/Card";
import styles from "./StatCard.module.css";
import { Search, Bell, MessageCircle, Settings } from "lucide-react";

export default function StatCard({ variant = "teal", Icon, value, label }) {
  return (
    <Card className={`${styles.card} ${styles[variant]}`}>
      <div className={styles.icon}>{Icon && <Icon size={20} />}</div>{" "}
      <div className={styles.value}>{value}</div>
      <div className={styles.label}>{label}</div>
      <div className={styles.decor} aria-hidden="true" />
    </Card>
  );
}
