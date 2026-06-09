"use client";

import { motion, useMotionValue, useTransform } from "framer-motion";
import { Code, ArrowRight } from "lucide-react";
import styles from "./About.module.css";
import Link from "next/link";
import Image from "next/image";

export default function About() {
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const rotateX = useTransform(y, [-100, 100], [10, -10]);
  const rotateY = useTransform(x, [-100, 100], [-10, 10]);

  function handleMouse(event) {
    const rect = event.currentTarget.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;
    x.set(event.clientX - centerX);
    y.set(event.clientY - centerY);
  }

  function handleMouseLeave() {
    x.set(0);
    y.set(0);
  }

  return (
    <section id="about" className={`section ${styles.aboutSection}`}>
      <div className={`container ${styles.aboutGrid}`}>
        <motion.div
          className={styles.imageWrapper}
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          onMouseMove={handleMouse}
          onMouseLeave={handleMouseLeave}
          style={{ rotateX, rotateY }}
        >
          <div className={styles.imageInner}>
            <Image
              src="/images/about/about.png"
              alt="About West Elinor"
              fill
              className={styles.aboutImage}
              unoptimized
            />
            <div className={styles.imageOverlay}>
              <Code size={48} className={styles.imageOverlayIcon} />
              <h4 style={{ fontSize: "1.25rem", fontWeight: "bold" }}>West Elinor</h4>
              <p style={{ color: "var(--color-text-muted)", fontSize: "0.875rem" }}>Digital Excellence</p>
            </div>
          </div>
        </motion.div>

        <motion.div
          className={styles.textContent}
          initial={{ opacity: 0, x: 50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          <h2 className={styles.heading}>
            About <span className="text-gradient">West Elinor</span>
          </h2>
          <p className={styles.paragraph}>
            We deliver solutions that help companies leverage their performance. We are committed to driving business value across all industry verticals. We are respected to be part of a craft that improves execution, empowers change, and helps move humanity ahead toward a superior life.
          </p>
          <p className={styles.paragraph}>
            Our Company has a very strong foothold and customer base in geographies like the United States, Canada, Middle East, Africa, United Kingdom, and Asia Pacific.
          </p>
          <div>
            <Link href="/about-us" className="btn btn-outline">
              Learn More
              <ArrowRight size={20} />
            </Link>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
