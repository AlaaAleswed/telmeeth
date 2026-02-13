import Card from "../ui/Card";
import styles from "./HeroCard.module.css";
import robot from "../../assets/robot.png"

export default function HeroCard() {
  return (
    <Card className={styles.hero}>
      <div className={styles.left}>
        <h2 className={styles.title}>Hello, Ahmed !</h2>
        <p className={styles.subtitle}>
          We've missed you! Check out what's new <br />
          and improved in your dashboard.
        </p>
        <button className={styles.cta}>Explore More About Telmeeth AI</button>
      </div>

      <div className={styles.robotWrap} aria-hidden="true">
          <img src={robot} alt="" />
      </div>
    </Card>
  );
}

