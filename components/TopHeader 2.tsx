"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import styles from "./TopHeader.module.css";

const navItems = [
  { href: "#hero", label: "Home", icon: "01" },
  { href: "#problem", label: "Problem", icon: "02" },
  { href: "#solution", label: "Solution", icon: "03" },
  { href: "#impact", label: "Impact", icon: "04" },
  { href: "#connect", label: "Connect", icon: "05" },
];

export default function TopHeader() {
  const [activeSection, setActiveSection] = useState(navItems[0].href);

  useEffect(() => {
    const handleHashChange = () => {
      if (window.location.hash) {
        setActiveSection(window.location.hash);
      }
    };

    handleHashChange();
    window.addEventListener("hashchange", handleHashChange);

    return () => window.removeEventListener("hashchange", handleHashChange);
  }, []);

  return (
    <header className={styles.header}>
      <span className={styles.cornerPlusLeft}>+</span>
      <div className={styles.logoContainer}>
        <Link href="#hero" className={styles.logoText}>
          BHARAT SMART PPE
        </Link>
      </div>

      <nav className={styles.navContainer} aria-label="Section navigation">
        {navItems.map((item) => {
          const isActive = activeSection === item.href;

          return (
            <Link
              key={item.href}
              href={item.href}
              className={`${styles.navItem} ${isActive ? styles.active : ""}`}
              onClick={() => setActiveSection(item.href)}
            >
              <span className={styles.icon} aria-hidden="true">
                {item.icon}
              </span>
              <span className={styles.label}>{item.label}</span>
            </Link>
          );
        })}
      </nav>

      <div className={styles.rightSlot} />
      <span className={styles.cornerPlusRight}>+</span>
    </header>
  );
}
