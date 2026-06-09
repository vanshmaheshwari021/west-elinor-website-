"use client";

import { motion } from "framer-motion";
import Image from "next/image";

export default function Solutions() {
  return (
    <section id="solutions" className="section" style={{ backgroundColor: "var(--color-surface)" }}>
      <div className="container">
        <div style={{ display: "flex", flexWrap: "wrap", alignItems: "center", gap: "4rem" }}>
          
          <motion.div 
            style={{ flex: "1 1 400px" }}
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="section-title" style={{ textAlign: "left" }}>
              OUR <span className="text-gradient">SOLUTIONS</span>
            </h2>
            <p style={{ fontSize: "1.1rem", lineHeight: "1.8", color: "var(--color-text-muted)", marginBottom: "2rem" }}>
              West Elinor Technologies provides software solutions to organizations of any size, leveraging the latest developments in technology to bring your business the software it needs to succeed. Business solutions we deliver are Learning & Development, Web Application Development, Mobile App Development, Training Solutions, Business Technology Solutions, Digital Marketing and Business Development Solution.
            </p>
            <a 
              href="#services"
              className="btn btn-outline" 
              style={{ display: 'inline-block' }}
            >
              MORE
            </a>
          </motion.div>

          <motion.div 
            style={{ flex: "1 1 400px", position: "relative", height: "400px", borderRadius: "12px", overflow: "hidden", boxShadow: "var(--glass-shadow)" }}
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            {/* Using a sleek placeholder corporate image representing solutions until a custom one is needed */}
            <Image 
              src="/images/banners/2.jpg" 
              alt="Our Solutions" 
              fill 
              style={{ objectFit: "cover" }} 
            />
          </motion.div>

        </div>
      </div>
    </section>
  );
}
