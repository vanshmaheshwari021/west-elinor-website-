"use client";

import { MessageCircle, Globe, Share2, Hash } from "lucide-react";
import styles from "./Footer.module.css";
import Link from "next/link";

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={`container ${styles.footerGrid}`}>
        <div className={styles.footerCol}>
          <h3>Why Us?</h3>
          <p className={styles.footerText}>
            West Elinor aims to accelerate your business productivity as well as profitability. We create digital solutions for international corporations and small businesses. We build the technology of tomorrow, today.
          </p>
          <div className={styles.socialLinks}>
            <Link href="#" className={styles.socialIcon}><MessageCircle size={20} /></Link>
            <Link href="#" className={styles.socialIcon}><Hash size={20} /></Link>
            <Link href="#" className={styles.socialIcon}><Globe size={20} /></Link>
            <Link href="#" className={styles.socialIcon}><Share2 size={20} /></Link>
          </div>
        </div>

        <div className={styles.footerCol}>
          <h3>Quick Links</h3>
          <div className={styles.footerLinks}>
            <Link href="/#home" className={styles.footerLink}>Home</Link>
            <Link href="/#about" className={styles.footerLink}>About Us</Link>
            <Link href="/#services" className={styles.footerLink}>Services</Link>
            <Link href="/#contact" className={styles.footerLink}>Contact Us</Link>
          </div>
        </div>

        <div className={styles.footerCol}>
          <h3>Services</h3>
          <div className={styles.footerLinks}>
            <Link href="/services/web-application" className={styles.footerLink}>Web Development</Link>
            <Link href="/services/mobile-application" className={styles.footerLink}>Mobile Development</Link>
            <Link href="/services/learning-and-development" className={styles.footerLink}>Elearning Services</Link>
            <Link href="/services/learning-and-development" className={styles.footerLink}>LMS Services</Link>
            <Link href="/services/digital-marketing" className={styles.footerLink}>Digital Marketing</Link>
          </div>
        </div>
      </div>

      <div className="container">
        <div className={styles.copyright}>
          <p>&copy; {new Date().getFullYear()} West Elinor. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
