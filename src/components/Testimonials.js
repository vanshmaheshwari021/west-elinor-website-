"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Quote, ChevronLeft, ChevronRight } from "lucide-react";
import styles from "./Testimonials.module.css";

const testimonials = [
  {
    text: "Team did a great job for us on a pinch and in very short notice. We will be looking to work with WE for longer-term projects in the near future.",
    author: "Arpita Bhattacharya",
    role: "L&D Manager | Ingram Micro",
  },
  {
    text: "Team is very proficient in English communication. A pool talented web designers with an excellent skill set in E-Learning development. WE team has successfully created many interactive tools for our online school.",
    author: "Doug Dvorak",
    role: "Motivational Sales Speaker",
  },
  {
    text: "Excellent team. Contributes quality work which is always on time and to the expected standard. Team is also a great communicator. I look forward to working with the team on future projects. Thanks WE!",
    author: "Sara Shumpert",
    role: "Director | The Packaging School",
  },
];

export default function Testimonials() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [direction, setDirection] = useState(0);

  const slideVariants = {
    enter: (direction) => ({
      x: direction > 0 ? 1000 : -1000,
      opacity: 0,
    }),
    center: {
      zIndex: 1,
      x: 0,
      opacity: 1,
    },
    exit: (direction) => ({
      zIndex: 0,
      x: direction < 0 ? 1000 : -1000,
      opacity: 0,
    }),
  };

  const swipeConfidenceThreshold = 10000;
  const swipePower = (offset, velocity) => {
    return Math.abs(offset) * velocity;
  };

  const paginate = (newDirection) => {
    setDirection(newDirection);
    setCurrentIndex((prevIndex) => {
      let nextIndex = prevIndex + newDirection;
      if (nextIndex < 0) nextIndex = testimonials.length - 1;
      if (nextIndex >= testimonials.length) nextIndex = 0;
      return nextIndex;
    });
  };

  return (
    <section className={`section ${styles.testimonialsSection}`}>
      <div className="container">
        <h2 className="section-title">
          What <span className="text-gradient">Clients Say</span>
        </h2>

        <div className={styles.carouselContainer}>
          <AnimatePresence initial={false} custom={direction}>
            <motion.div
              key={currentIndex}
              custom={direction}
              variants={slideVariants}
              initial="enter"
              animate="center"
              exit="exit"
              transition={{
                x: { type: "spring", stiffness: 300, damping: 30 },
                opacity: { duration: 0.2 },
              }}
              drag="x"
              dragConstraints={{ left: 0, right: 0 }}
              dragElastic={1}
              onDragEnd={(e, { offset, velocity }) => {
                const swipe = swipePower(offset.x, velocity.x);

                if (swipe < -swipeConfidenceThreshold) {
                  paginate(1);
                } else if (swipe > swipeConfidenceThreshold) {
                  paginate(-1);
                }
              }}
              className={styles.testimonialCard}
            >
              <Quote size={48} className={styles.quoteIcon} />
              <p className={styles.quoteText}>"{testimonials[currentIndex].text}"</p>
              <div className={styles.authorInfo}>
                <span className={styles.authorName}>{testimonials[currentIndex].author}</span>
                <span className={styles.authorRole}>{testimonials[currentIndex].role}</span>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        <div className={styles.controls}>
          <button className={styles.controlBtn} onClick={() => paginate(-1)}>
            <ChevronLeft size={24} />
          </button>
          <button className={styles.controlBtn} onClick={() => paginate(1)}>
            <ChevronRight size={24} />
          </button>
        </div>
      </div>
    </section>
  );
}
