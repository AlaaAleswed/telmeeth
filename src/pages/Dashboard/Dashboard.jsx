import DashboardLayout from "../../components/layout/DashboardLayout";
import styles from "./Dashboard.module.css";

import HeroCard from "../../components/dashboard/HeroCard";
import StatCard from "../../components/dashboard/StatCard";
import DonutCard from "../../components/dashboard/DonutCard";
import Card from "../../components/ui/Card";
import CalendarCard from "../../components/dashboard/CalenderCard";
import HomeworkCard from "../../components/dashboard/HomeworkCard";
import UpcomingSchedule from "../../components/dashboard/UpcomingSchedule";
import LearningChart from "../../components/dashboard/LearningChart";
import AssignmentsTable from "../../components/dashboard/AssignmentsTable";
import { LibraryBig, ClipboardList, BarChart3 } from "lucide-react";

export default function Dashboard() {
  return (
    <DashboardLayout>
      <div className={styles.page}>
        <div className={styles.mainGrid}>
          <div className={styles.areaHero}>
            <HeroCard />
          </div>

          <div className={styles.areaAttendance}>
            <DonutCard
              title="Attendance"
              percent={80}
              subtitle="Good Ahmed keep going"
            />
          </div>

          <div className={styles.areaStats}>
            <div className={styles.statsRow}>
              <StatCard
                variant="teal"
                Icon={LibraryBig}
                value="5"
                label="Subjects in progress"
              />
              <StatCard
                variant="orange"
                Icon={ClipboardList}
                value="5"
                label="Exams waiting you"
              />
              <StatCard
                variant="dark"
                Icon={BarChart3}
                value="80.86"
                label="Average"
              />{" "}
            </div>
          </div>

          <div className={styles.areaChart}>
            <LearningChart />
          </div>

          <div className={styles.areaProgress}>
            <DonutCard
              title=""
              percent={75}
              subtitle="My Progress"
              buttonText="More Details"
            />
          </div>

          <div className={styles.areaAssignments}>
            <AssignmentsTable />
          </div>
        </div>

        <aside className={styles.rightRail}>
          <CalendarCard />
          <HomeworkCard />
          <UpcomingSchedule />
        </aside>
      </div>
    </DashboardLayout>
  );
}
