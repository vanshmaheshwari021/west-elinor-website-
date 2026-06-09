"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import styles from "./Trust.module.css";

const partners = [
  { name: "Bridgestone", src: "/images/partners/bridgestone.png" },
  { name: "Servion", src: "/images/partners/servion.png" },
  { name: "Unilever", src: "/images/partners/unilever.png" },
  { name: "Ingram Micro", src: "/images/partners/ingram.png" },
  { name: "Marriott", src: "/images/partners/marriot.png" },
  { name: "The Packaging School", src: "/images/partners/packaging.png" },
  { name: "Johnson & Johnson", src: "/images/partners/johnson.png" },
  { name: "World Fuel", src: "/images/partners/worldfuel.png" },
];

export default function Trust() {
  return (
    <section className={styles.trustSection}>
      <div className="container" style={{ padding: "0" }}>
        <h3 className={styles.title}>Trusted By Industry Leaders</h3>
        
        <div className={styles.marqueeContainer}>
          <motion.div
            className={styles.marqueeContent}
            animate={{ x: ["0%", "-50%"] }}
            transition={{
              ease: "linear",
              duration: 20,
              repeat: Infinity,
            }}
          >
            {/* Double the array for seamless looping */}
            {[...partners, ...partners].map((partner, index) => (
              <Image
                key={index}
                src={partner.src}
                alt={partner.name}
                width={150}
                height={60}
                className={styles.logoItem}
                unoptimized
              />
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
