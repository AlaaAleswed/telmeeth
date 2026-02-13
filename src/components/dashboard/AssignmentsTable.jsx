import Card from "../ui/Card";
import styles from "./AssignmentsTable.module.css";
import { Paperclip, MessageCircle, } from "lucide-react";

const rows = [
  { name: "Algebra Practice Report", dueDate: "Oct 20,2027", status: "In Progress", progress: 70 },
  { name: "Algebra Practice Report", dueDate: "Nov 15, 2027", status: "Not Started", progress: 40 },
  { name: "Algebra Practice Report", dueDate: "Nov 5, 2027", status: "In Progress", progress: 100 },
  { name: "Algebra Practice Report", dueDate: "Dec 10, 2027", status: "In Progress", progress: 55 },
];

function StatusBadge({ status }) {
  const cls =
    status === "Completed"
      ? styles.completed
      : status === "Not Started"
      ? styles.overdue
      : styles.pending;

  return <span className={`${styles.badge} ${cls}`}>{status}</span>;
}

export default function AssignmentsTable() {
  return (
    <Card className={styles.card}>
      <div className={styles.header}>
        <div className={styles.title}>Assignments</div>
        <button className={styles.more} aria-label="More">⋯</button>
      </div>

      <div className={styles.table}>
        <div className={`${styles.row} ${styles.head}`}>
          <div>Assignment</div>
          <div>dueDate</div>
          <div>Status</div>
          <div>Progress</div>
          <div />
        </div>

        {rows.map((r) => (
          <div key={r.name} className={styles.row}>
            <div className={styles.name}>{r.name}</div>
            <div className={styles.dueDate}>{r.dueDate}</div>
            <div><StatusBadge status={r.status} /></div>
            <div className={styles.progressCell}>
              <div className={styles.progressBar}>
                <div
                  className={styles.progressFill}
                  style={{ width: `${r.progress}%` }}
                />
              </div>
              <div className={styles.progressText}>{r.progress}%</div>
            </div>
            <div className={styles.actions}>
              <button className={styles.iconBtn} title="View"><MessageCircle size={18} /></button>
              <button className={styles.iconBtn} title="Edit"><Paperclip size={18} /></button>
            </div>
          </div>
        ))}
      </div>
    </Card>
  );
}