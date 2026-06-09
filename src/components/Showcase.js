"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import styles from "./Showcase.module.css";
import Link from "next/link";

const projects = [
  {
    title: "Express Node.js Web Application",
    category: "Web Application",
    slug: "express-nodejs-web-application",
    image: "/images/banners/3.jpg",
  },
  {
    title: "Corporate PHP Web Application",
    category: "Web Application",
    slug: "corporate-php-web-application",
    image: "/images/banners/2.jpg",
  },
  {
    title: "PHP Ecommerce Website",
    category: "E-Commerce",
    slug: "php-ecommerce-website",
    image: "/images/banners/1.jpg",
  },
  {
    title: "Mobile App Real Estate",
    category: "Mobile Application",
    slug: "mobile-app-real-estate",
    image: "/images/banners/3.jpg",
  },
  {
    title: "iOS Ecommerce App",
    category: "Mobile Application",
    slug: "ios-ecommerce-app",
    image: "/images/banners/1.jpg",
  },
  {
    title: "Bespoke Elearning Content",
    category: "Learning & Development",
    slug: "bespoke-elearning-content",
    image: "/images/banners/2.jpg",
  },
  {
    title: "Gamified Learning",
    category: "Learning & Development",
    slug: "gamified-learning",
    image: "/images/banners/3.jpg",
  },
];

export default function Showcase() {
  return (
    <section id="showcase" className={`section ${styles.showcaseSection}`}>
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className={styles.header}
        >
          <h2 className="section-title">
            Our <span className="text-gradient">Showcase</span>
          </h2>
          <p className={styles.subtitle}>
            Explore our latest projects and see how we bring digital experiences to life.
          </p>
        </motion.div>

        <div className={styles.grid}>
          {projects.map((project, index) => (
            <motion.div
              key={index}
              className={styles.projectCard}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              <div className={styles.imageWrapper}>
                <Image 
                  src={project.image} 
                  alt={project.title} 
                  fill 
                  style={{ objectFit: 'cover' }} 
                  unoptimized
                />
                <div className={styles.overlay}>
                  <div className={styles.overlayContent}>
                    <span className={styles.category}>{project.category}</span>
                    <h3 className={styles.title}>{project.title}</h3>
                    <Link href={`/projects/${project.slug}`} className="btn btn-outline" style={{ borderColor: 'white', color: 'white', marginTop: '1rem' }}>
                      View Details
                    </Link>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
