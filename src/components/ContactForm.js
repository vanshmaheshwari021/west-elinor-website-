"use client";

import { motion } from "framer-motion";
import { MapPin, Phone, Mail, Send, CheckCircle } from "lucide-react";
import styles from "./ContactForm.module.css";
import { useState } from "react";

export default function ContactForm() {
  const [formData, setFormData] = useState({ name: "", email: "", message: "" });
  const [status, setStatus] = useState({ submitting: false, success: false, error: null });

  const handleChange = (e) => {
    setFormData(prev => ({ ...prev, [e.target.id]: e.target.value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus({ submitting: true, success: false, error: null });

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData)
      });

      if (!response.ok) throw new Error("Failed to send message");

      setStatus({ submitting: false, success: true, error: null });
      setFormData({ name: "", email: "", message: "" }); // Reset form
      
      // Clear success message after 5 seconds
      setTimeout(() => {
        setStatus(prev => ({ ...prev, success: false }));
      }, 5000);
      
    } catch (err) {
      setStatus({ submitting: false, success: false, error: "Something went wrong. Please try again." });
    }
  };

  return (
    <section id="contact" className={styles.contactSection}>
      <div className={`container ${styles.contactGrid}`}>
        <motion.div
          className={styles.contactInfo}
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <div>
            <h2 className={styles.heading}>
              Let's <span className="text-gradient">Propel!</span>
            </h2>
            <p className={styles.subHeading}>
              Empower your business with us. Tell us about your idea, and we'll choose the best technology for your next project.
            </p>
          </div>

          <div className={styles.infoItem}>
            <div className={styles.iconWrapper}><MapPin size={24} /></div>
            <div className={styles.infoText}>
              <h4>Head Office</h4>
              <a href="https://maps.google.com/?q=5125+W.+Oquendo+Rd+Ste+12+Las+Vegas,+NV+89118,+USA" target="_blank" rel="noopener noreferrer" className={styles.infoLink}>
                5125 W. Oquendo Rd Ste 12<br />Las Vegas, NV 89118, USA
              </a>
            </div>
          </div>

          <div className={styles.infoItem}>
            <div className={styles.iconWrapper}><Phone size={24} /></div>
            <div className={styles.infoText}>
              <h4>Phone</h4>
              <a href="tel:+919829129549" className={styles.infoLink}>+91-982-912-9549</a>
            </div>
          </div>

          <div className={styles.infoItem}>
            <div className={styles.iconWrapper}><Mail size={24} /></div>
            <div className={styles.infoText}>
              <h4>Email</h4>
              <a href="mailto:info@westelinor.com" className={styles.infoLink}>info@westelinor.com</a>
            </div>
          </div>
        </motion.div>

        <motion.form
          className={styles.contactForm}
          initial={{ opacity: 0, x: 30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.2 }}
          onSubmit={handleSubmit}
        >
          <h3>Want to work with us?</h3>
          <div className={styles.formGroup}>
            <label htmlFor="name">Your Name</label>
            <input type="text" id="name" value={formData.name} onChange={handleChange} className="input" placeholder="John Doe" required />
          </div>
          <div className={styles.formGroup}>
            <label htmlFor="email">Your Email</label>
            <input type="email" id="email" value={formData.email} onChange={handleChange} className="input" placeholder="john@example.com" required />
          </div>
          <div className={styles.formGroup}>
            <label htmlFor="message">Your Message</label>
            <textarea id="message" value={formData.message} onChange={handleChange} className={`input ${styles.textarea}`} placeholder="How can we help?" required></textarea>
          </div>
          
          {status.error && <p style={{ color: "var(--color-danger)", marginBottom: "1rem" }}>{status.error}</p>}
          {status.success && <p style={{ color: "var(--color-success)", display: "flex", alignItems: "center", gap: "0.5rem", marginBottom: "1rem" }}><CheckCircle size={18} /> Message sent successfully!</p>}
          
          <button type="submit" className="btn btn-primary" style={{ marginTop: "1rem" }} disabled={status.submitting}>
            {status.submitting ? "Sending..." : <>Send Message <Send size={18} /></>}
          </button>
        </motion.form>
      </div>
    </section>
  );
}
