"use client";

import { useState, useEffect, useRef, useCallback, useReducer } from "react";
import { motion, useScroll, useMotionValueEvent } from "framer-motion";
import styles from "./TopHeader.module.css";
import Link from "next/link";
import dynamic from "next/dynamic";

const ScrollingClock = dynamic(() => import("@/components/ScrollingClock"), {
  ssr: false,
});

const ShieldIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
    <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
  </svg>
);

const HomeIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
    <path d="M3 10L12 3l9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
    <circle cx="12" cy="18" r="1.5" fill="currentColor" stroke="none" />
  </svg>
);

const MailIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
    <rect width="20" height="16" x="2" y="4" rx="2" />
    <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
  </svg>
);

const HexagonIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
    <path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z" />
    <circle cx="12" cy="12" r="3" />
  </svg>
);

const EyeIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
    <path d="M2 12s3-7 10-7 10 7 10 7-3 7-10 7-10-7-10-7Z" />
    <circle cx="12" cy="12" r="3" />
  </svg>
);

const BuildingIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
    <path d="M12 2L2 8v2h20V8Z" />
    <path d="M4 12h3v7H4zM10.5 12h3v7h-3zM17 12h3v7h-3z" />
    <path d="M2 20h20v2H2z" />
  </svg>
);

const LightbulbGearIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
    <path d="M12 21a2 2 0 0 1-2-2h4a2 2 0 0 1-2 2zm-3-4h6v1H9v-1zm4.5-9v2h-1V8h1zm-5.5 3h2v1H8v-1zm3.5 3v2h-1v-2h1zM12 3a7 7 0 0 0-4.99 11.94A5 5 0 0 1 9 17h1v-2H9v-1h2v-2H8V9l-1 1v1H6v-3l2-2h1V5h-1V3.5L9 3V2h3v1zm9 6h-2.1a6.9 6.9 0 0 0-1.4-3.4L19 4.1l-1.4-1.4-1.5 1.5A6.9 6.9 0 0 0 12.7 2.8V1h-2v1.8A6.9 6.9 0 0 0 7.3 4.2L5.8 2.7 4.4 4.1l1.5 1.5A6.9 6.9 0 0 0 4.5 9H2.5v2h2c.1 1.2.5 2.4 1.4 3.4l-1.5 1.5 1.4 1.4 1.5-1.5c1 .9 2.2 1.3 3.4 1.4V20h2v-2.2a6.9 6.9 0 0 0 3.4-1.4l1.5 1.5 1.4-1.4-1.5-1.5A6.9 6.9 0 0 0 19.5 11h2.1V9zm-5.6 4.6l1.4-1.4-1.4-1.4-1.4 1.4 1.4 1.4z" />
  </svg>
);

const navItems = [
  { id: "home", icon: <HomeIcon />, label: "Home" },
  { id: "problem", icon: <LightbulbGearIcon />, label: "Problem" },
  { id: "solution", icon: <ShieldIcon />, label: "Solution" },
  { id: "impact", icon: <EyeIcon />, label: "Impact" },
  { id: "idex", icon: <BuildingIcon />, label: "IDEX" },
  { id: "about", icon: <HexagonIcon />, label: "About" },
  { id: "connect", icon: <MailIcon />, label: "Connect" },
];

export default function TopHeader() {
  const [active, setActive] = useReducer(
    (_current: string, next: string) => next,
    "home"
  );
  const [hidden, setHidden] = useState(false);
  const { scrollY } = useScroll();
  const isScrollingProgrammatically = useRef(false);
  const lastScrollY = useRef(0);
  const headerRef = useRef<HTMLElement | null>(null);

  useMotionValueEvent(scrollY, "change", (latest) => {
    if (isScrollingProgrammatically.current) return;

    const heroSection = document.getElementById("home");
    const headerHeight = headerRef.current?.offsetHeight ?? 0;
    const heroBottom = heroSection
      ? heroSection.offsetTop + heroSection.offsetHeight - headerHeight
      : window.innerHeight;
    const isInHero = latest < heroBottom;
    const isScrollingDown = latest > lastScrollY.current;

    if (isInHero) {
      if (isScrollingDown && latest > 1) {
        setHidden(true);
      } else {
        setHidden(false);
      }
    } else {
      setHidden(true);
    }

    lastScrollY.current = latest;
  });

  useEffect(() => {
    const sections = navItems.map((item) => document.getElementById(item.id));

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting && entry.target.id) {
            setActive(entry.target.id);
          }
        });
      },
      { threshold: 0.3 }
    );

    sections.forEach((section) => {
      if (section) observer.observe(section);
    });

    return () => {
      observer.disconnect();
    };
  }, []);

  const scrollToSection = useCallback((itemId: string) => {
    const target = document.getElementById(itemId);
    if (!target) return false;

    const headerHeight = headerRef.current?.offsetHeight ?? 0;
    const rect = target.getBoundingClientRect();
    const visibleHeight = window.innerHeight - headerHeight;
    const anchorOffsetInsideSection = Math.min(rect.height / 2, visibleHeight / 2);
    const targetAnchorY = rect.top + window.scrollY + anchorOffsetInsideSection;
    const viewportAnchorY = headerHeight + visibleHeight / 2;
    const desiredTop = Math.max(0, Math.round(targetAnchorY - viewportAnchorY));

    const root = document.documentElement;
    const previousBehavior = root.style.scrollBehavior;
    root.style.scrollBehavior = "auto";
    window.scrollTo({ top: desiredTop, behavior: "auto" });
    root.style.scrollBehavior = previousBehavior;

    return Math.abs(Math.round(window.scrollY) - desiredTop) <= 2;
  }, []);

  useEffect(() => {
    const id = window.location.hash.replace("#", "");
    if (!id) return;

    let attempts = 0;
    const timer = window.setInterval(() => {
      attempts += 1;
      const aligned = scrollToSection(id);
      if (aligned || attempts >= 40) {
        window.clearInterval(timer);
      }
    }, 50);

    return () => window.clearInterval(timer);
  }, [scrollToSection]);

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, itemId: string) => {
    e.preventDefault();
    isScrollingProgrammatically.current = true;
    setActive(itemId);
    setHidden(false);

    window.history.replaceState(null, "", `#${itemId}`);

    let attempts = 0;
    const run = () => {
      attempts += 1;
      const aligned = scrollToSection(itemId);
      if (aligned || attempts >= 40) {
        isScrollingProgrammatically.current = false;
        return;
      }
      window.setTimeout(run, 50);
    };
    run();
  };

  return (
    <motion.header
      ref={headerRef}
      className={styles.header}
      variants={{
        visible: { y: 0 },
        hidden: { y: "-100%" },
      }}
      animate={hidden ? "hidden" : "visible"}
      transition={{ duration: 0.16, ease: "easeOut" }}
    >
      <div className={styles.cornerPlusLeft}>+</div>

      <div className={styles.logoContainer}>
        <Link href="/" className="interactive">
          <span className={styles.logoText}>Bharat Rakshak</span>
        </Link>
      </div>

      <nav className={styles.navContainer}>
        {navItems.map((item) => (
          <a
            key={item.id}
            href={`#${item.id}`}
            className={`${styles.navItem} ${active === item.id ? styles.active : ""} interactive`}
            title={item.label}
            aria-label={`Navigate to ${item.label}`}
            onClick={(e) => handleNavClick(e, item.id)}
          >
            <span className={styles.icon}>{item.icon}</span>
            <span className={styles.label}>{item.label}</span>
          </a>
        ))}
      </nav>

      <div className={styles.rightSlot}>
        <ScrollingClock />
      </div>

      <div className={styles.cornerPlusRight}>+</div>
    </motion.header>
  );
}
