"use client";

import { motion, useMotionValue, useTransform } from "framer-motion";
import { MonitorSmartphone, Code2, GraduationCap, Briefcase, BarChart, ArrowRight } from "lucide-react";
import styles from "./Services.module.css";
import Link from "next/link";

const services = [
  {
    title: "Web Application",
    slug: "web-application",
    description: "Custom web applications designed to streamline your business operations with cutting-edge technology.",
    icon: <Code2 size={32} />,
    delay: 0.1,
  },
  {
    title: "Mobile Application",
    slug: "mobile-application",
    description: "Native and cross-platform mobile apps for iOS and Android to engage your customers anywhere.",
    icon: <MonitorSmartphone size={32} />,
    delay: 0.2,
  },
  {
    title: "Learning & Development",
    slug: "learning-and-development",
    description: "Comprehensive LMS and eLearning solutions tailored to maximize training effectiveness.",
    icon: <GraduationCap size={32} />,
    delay: 0.3,
  },
  {
    title: "Training Solutions",
    slug: "training-solutions",
    description: "Interactive training modules and corporate training programs built for optimal results.",
    icon: <Briefcase size={32} />,
    delay: 0.4,
  },
  {
    title: "Digital Marketing",
    slug: "digital-marketing",
    description: "SEO, SMO, and digital media strategies to amplify your brand's online presence.",
    icon: <BarChart size={32} />,
    delay: 0.5,
  },
];

function Flashcard({ service }) {
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const rotateX = useTransform(y, [-100, 100], [15, -15]);
  const rotateY = useTransform(x, [-100, 100], [-15, 15]);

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
    <Link href={`/services/${service.slug}`} className={styles.cardWrapper}>
      <motion.div
        className={styles.card}
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5, delay: service.delay }}
        onMouseMove={handleMouse}
        onMouseLeave={handleMouseLeave}
        style={{ rotateX, rotateY }}
      >
        <div className={styles.iconWrapper}>{service.icon}</div>
        <h3 className={styles.cardTitle}>{service.title}</h3>
        <p className={styles.cardDescription}>{service.description}</p>
        <span className={styles.learnMore}>
          Learn More <ArrowRight className={styles.learnMoreIcon} size={16} />
        </span>
      </motion.div>
    </Link>
  );
}

export default function Services() {
  return (
    <section id="services" className={`section ${styles.servicesSection}`}>
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <h2 className="section-title">
            Our <span className="text-gradient">Solutions & Services</span>
          </h2>
        </motion.div>

        <div className="grid-3">
          {services.map((service, index) => (
            <Flashcard key={index} service={service} />
          ))}
        </div>
      </div>
    </section>
  );
}
