"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { Menu, X } from "lucide-react";
import styles from "./Header.module.css";

const navLinks = [
  { name: "Home", href: "/#home" },
  { name: "About", href: "/about-us" },
  { 
    name: "Solutions", 
    href: "/#solutions",
    dropdown: [
      { name: "E-Learning", href: "/services/learning-and-development" },
      { name: "LMS Platforms", href: "/services/learning-and-development" },
      { name: "Custom Software", href: "/services/web-application" }
    ]
  },
  { 
    name: "Services", 
    href: "/#services",
    dropdown: [
      { name: "Web Development", href: "/services/web-application" },
      { name: "Mobile App Development", href: "/services/mobile-application" },
      { name: "Digital Marketing", href: "/services/digital-marketing" },
      { name: "Training Solutions", href: "/services/training-solutions" }
    ]
  },
  { name: "Showcase", href: "/#showcase" },
];

export default function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header className={`${styles.header} ${isScrolled ? styles.scrolled : ""}`}>
      <div className="container">
        <div className={styles.headerInner}>
          <Link href="/" className={styles.logo}>
            <Image 
              src="/images/logo.png" 
              alt="West Elinor Logo" 
              width={200} 
              height={50} 
              style={{ objectFit: 'contain' }}
              priority
            />
          </Link>

          {/* Desktop Nav */}
          <nav className={styles.desktopNav}>
            <ul className={styles.navList}>
              {navLinks.map((link) => (
                <li key={link.name} className={styles.navItem}>
                  <Link href={link.href} className={styles.navLink}>
                    {link.name}
                  </Link>
                  {link.dropdown && (
                    <div className={styles.dropdownMenu}>
                      {link.dropdown.map((dropItem) => (
                        <Link key={dropItem.name} href={dropItem.href} className={styles.dropdownLink}>
                          {dropItem.name}
                        </Link>
                      ))}
                    </div>
                  )}
                </li>
              ))}
            </ul>
            <Link href="#contact" className="btn btn-primary" style={{ padding: '0.5rem 1rem' }}>
              Contact Us
            </Link>
          </nav>

          {/* Mobile Menu Button */}
          <button
            className={styles.mobileMenuBtn}
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label="Toggle menu"
          >
            {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile Nav */}
      <div className={`${styles.mobileNav} ${mobileMenuOpen ? styles.mobileNavOpen : ""}`}>
        <div className="container">
          <nav className={styles.mobileNavInner}>
            {navLinks.map((link) => (
              <Link
                key={link.name}
                href={link.href}
                className={styles.mobileNavLink}
                onClick={() => setMobileMenuOpen(false)}
              >
                {link.name}
              </Link>
            ))}
            <Link
              href="#contact"
              className="btn btn-primary"
              onClick={() => setMobileMenuOpen(false)}
              style={{ justifyContent: 'center' }}
            >
              Contact Us
            </Link>
          </nav>
        </div>
      </div>
    </header>
  );
}
