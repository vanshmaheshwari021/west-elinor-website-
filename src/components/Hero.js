"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence, useMotionValue, useSpring, useTransform } from "framer-motion";
import { ArrowRight, PlayCircle, ChevronLeft, ChevronRight } from "lucide-react";
import styles from "./Hero.module.css";
import Link from "next/link";
import Image from "next/image";

const bannerImages = [
  "/images/banners/1.jpg",
  "/images/banners/2.jpg",
  "/images/banners/3.jpg",
];

export default function Hero() {
  const [currentImage, setCurrentImage] = useState(0);
  const [isVideoOpen, setIsVideoOpen] = useState(false);

  // Parallax mouse setup
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const springConfig = { damping: 50, stiffness: 400 };
  const smoothMouseX = useSpring(mouseX, springConfig);
  const smoothMouseY = useSpring(mouseY, springConfig);

  const parallaxX1 = useTransform(smoothMouseX, [-500, 500], [50, -50]);
  const parallaxY1 = useTransform(smoothMouseY, [-500, 500], [50, -50]);

  const parallaxX2 = useTransform(smoothMouseX, [-500, 500], [-30, 30]);
  const parallaxY2 = useTransform(smoothMouseY, [-500, 500], [-30, 30]);

  useEffect(() => {
    const handleMouseMove = (e) => {
      const { innerWidth, innerHeight } = window;
      mouseX.set(e.clientX - innerWidth / 2);
      mouseY.set(e.clientY - innerHeight / 2);
    };
    window.addEventListener("mousemove", handleMouseMove);

    const timer = setInterval(() => {
      setCurrentImage((prev) => (prev + 1) % bannerImages.length);
    }, 6000); 

    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
      clearInterval(timer);
    };
  }, [mouseX, mouseY]);

  const handleNext = () => setCurrentImage((prev) => (prev + 1) % bannerImages.length);
  const handlePrev = () => setCurrentImage((prev) => (prev - 1 + bannerImages.length) % bannerImages.length);

  return (
    <section id="home" className={styles.hero}>
      <div className={styles.heroBackground}>
        <AnimatePresence>
          <motion.div
            key={currentImage}
            initial={{ opacity: 0, scale: 1.1 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 1.5, ease: "easeInOut" }}
            style={{ width: '100%', height: '100%', position: 'absolute', top: 0, left: 0 }}
          >
            <Image
              src={`${bannerImages[currentImage]}?v=2`}
              alt="Hero Banner"
              fill
              className={styles.bgImage}
              unoptimized
            />
          </motion.div>
        </AnimatePresence>
        
        <div className={styles.bgOverlay} />

        <motion.div
          className={`${styles.floatingBlob} ${styles.blob1}`}
          style={{ x: parallaxX1, y: parallaxY1 }}
          animate={{ scale: [1, 1.1, 1] }}
          transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
        />
        <motion.div
          className={`${styles.floatingBlob} ${styles.blob2}`}
          style={{ x: parallaxX2, y: parallaxY2 }}
          animate={{ scale: [1, 1.2, 1] }}
          transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
        />
      </div>

      <div className={`container ${styles.heroContent}`}>
        <motion.h1
          className={styles.title}
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.2, type: "spring", stiffness: 100 }}
        >
          Accelerate Your <br />
          <span className="text-gradient">Business Potential</span>
        </motion.h1>

        <motion.p
          className={styles.subtitle}
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.4, type: "spring", stiffness: 100 }}
        >
          We create digital solutions for international corporations, small businesses, and organizations. We build the technology of tomorrow, today.
        </motion.p>

        <motion.div
          className={styles.ctaGroup}
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.6, type: "spring", stiffness: 100 }}
        >
          <Link href="#services" className="btn btn-primary">
            Explore Services
            <ArrowRight size={20} />
          </Link>
          <button onClick={() => setIsVideoOpen(true)} className="btn btn-outline">
            <PlayCircle size={20} />
            Watch Video
          </button>
        </motion.div>
      </div>

      <AnimatePresence>
        {isVideoOpen && (
          <motion.div 
            className={styles.videoModal}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setIsVideoOpen(false)}
            style={{
              position: 'fixed', top: 0, left: 0, width: '100%', height: '100%',
              backgroundColor: 'rgba(0,0,0,0.8)', zIndex: 9999,
              display: 'flex', alignItems: 'center', justifyContent: 'center'
            }}
          >
            <motion.div 
              initial={{ scale: 0.9 }}
              animate={{ scale: 1 }}
              exit={{ scale: 0.9 }}
              style={{ width: '80%', maxWidth: '900px', aspectRatio: '16/9', backgroundColor: '#000', borderRadius: '12px', overflow: 'hidden' }}
              onClick={(e) => e.stopPropagation()}
            >
              <video 
                src="https://www.w3schools.com/html/mov_bbb.mp4" 
                controls 
                autoPlay 
                style={{ width: '100%', height: '100%' }}
              >
                Your browser does not support HTML5 video.
              </video>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Slider Controls */}
      <div className={styles.sliderControls}>
        <button className={styles.controlBtn} onClick={handlePrev} aria-label="Previous image">
          <ChevronLeft size={32} />
        </button>
        <button className={styles.controlBtn} onClick={handleNext} aria-label="Next image">
          <ChevronRight size={32} />
        </button>
      </div>

      <div className={styles.sliderDots}>
        {bannerImages.map((_, idx) => (
          <button
            key={idx}
            className={`${styles.dot} ${idx === currentImage ? styles.active : ""}`}
            onClick={() => setCurrentImage(idx)}
            aria-label={`Go to slide ${idx + 1}`}
          />
        ))}
      </div>
    </section>
  );
}
