"use client";

import { motion, useMotionValue, useTransform, animate } from "framer-motion";
import { useEffect, useState } from "react";
import styles from "./Stats.module.css";

const stats = [
  { value: 14, label: "Years In Industry", suffix: "+" },
  { value: 10, label: "Countries Serving", suffix: "+" },
  { value: 200, label: "Clients Globally", suffix: "+" },
  { value: 28, label: "Clients From F500", suffix: "+" },
  { value: 50, label: "Digital Experts", suffix: "+" },
];

function Counter({ from = 0, to, suffix }) {
  const count = useMotionValue(from);
  const rounded = useTransform(count, (latest) => Math.round(latest));
  const [display, setDisplay] = useState(from);

  useEffect(() => {
    rounded.on("change", (v) => setDisplay(v));
  }, [rounded]);

  return (
    <motion.span
      className={styles.statNumber}
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true }}
      onViewportEnter={() => {
        animate(count, to, { duration: 2, ease: "easeOut" });
      }}
    >
      {display}
      {suffix}
    </motion.span>
  );
}

export default function Stats() {
  return (
    <section className={styles.statsSection}>
      <div className={styles.bgPattern} />
      <div className={`container ${styles.statsGrid}`}>
        {stats.map((stat, index) => (
          <motion.div
            key={index}
            className={styles.statItem}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: index * 0.1, duration: 0.5 }}
          >
            <Counter to={stat.value} suffix={stat.suffix} />
            <span className={styles.statLabel}>{stat.label}</span>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
