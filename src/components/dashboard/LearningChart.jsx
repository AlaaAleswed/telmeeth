import Card from "../ui/Card";
import styles from "./LearningChart.module.css";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

const data = [

  { day: "Mon", last: 12, thisWeek: 20 },
  { day: "Tue", last: 20, thisWeek: 28 },
  { day: "Wed", last: 26, thisWeek: 34 },
  { day: "Thu", last: 23, thisWeek: 12 },
  { day: "Fri", last: 28, thisWeek: 24 },
  { day: "Sat", last: 22, thisWeek: 30 },
  { day: "Sun", last: 18, thisWeek: 12 },
];

export default function LearningChart() {
  return (
    <Card className={styles.card}>
      <div className={styles.header}>
        <div>
          <div className={styles.title}>Learning Activity</div>
          <div className={styles.sub}>Learning Activity in the last week</div>
        </div>

        <div className={styles.legend}>
          <span className={styles.dotThis} />
          <span className={styles.legendText}>This week</span>
          <span className={styles.dotLast} />
          <span className={styles.legendText}>Last week</span>
        </div>
      </div>

      <div className={styles.chartWrap}>
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={data} margin={{ top: 10, right: 18, left: -10, bottom: 0 }}>
            <CartesianGrid strokeDasharray="4 6" />
            <XAxis dataKey="day" tickLine={false} axisLine={false} />
            <YAxis tickLine={false} axisLine={false} width={28} />
            <Tooltip />
            <Line
              type="monotone"
              dataKey="thisWeek"
              strokeWidth={3}
              dot={false}
              stroke="#0f7a7a"
            />
            <Line
              type="monotone"
              dataKey="last"
              strokeWidth={2}
              dot={false}
              stroke="#f28b2a"
            />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </Card>
  );
}