import { useState } from "react";
import { DayPicker } from "react-day-picker";
import "react-day-picker/style.css";

import Card from "../ui/Card";
import styles from "./CalenderCard.module.css";

export default function CalendarCard() {
  const [selected, setSelected] = useState(new Date());

  return (
    <Card className={styles.card}>
      <div className={styles.header}>
        <div className={styles.title}>Calendar</div>
        <button className={styles.more} aria-label="More">⋯</button>
      </div>

      <div className={styles.pickerWrap}>
        <DayPicker
          mode="single"
          selected={selected}
          onSelect={(d) => d && setSelected(d)}
          showOutsideDays
          className={styles.picker}
        />
      </div>
    </Card>
  );
}