import styles from "./Topbar.module.css";
import { Search, Bell, MessageCircle, Settings } from "lucide-react";

export default function Topbar() {
  return (
    <div className={styles.bar}>
      <div className={styles.title}>Dashboard</div>

      <div className={styles.searchWrap}>
        <Search size={16} />
        <input className={styles.search} placeholder="Search here..." />
      </div>

      <div className={styles.right}>
        <button className={styles.pill}>Eng (US) ▾</button>
        <button className={styles.iconBtn}><MessageCircle size={18} /></button>
        <button className={styles.iconBtn}>  <Bell size={18} /></button>
        <button className={styles.iconBtn}><Settings size={18} /></button>
        <div className={styles.avatar} />
      </div>
    </div>
  );
}