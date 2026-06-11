"use client";

import { useEffect, useRef } from "react";
import styles from "./IdexSection.module.css";

export default function IdexSection() {
    const sectionRef = useRef<HTMLElement>(null);
    const contentRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const observer = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting) {
                        entry.target.classList.add(styles.visible);
                    }
                });
            },
            { threshold: 0.3 }
        );

        if (contentRef.current) observer.observe(contentRef.current);
        return () => observer.disconnect();
    }, []);

    return (
        <section id="idex" ref={sectionRef} className={styles.section}>
            <div ref={contentRef} className={styles.content}>
                <span className="section-label">Programme Status</span>

                <div className={styles.badgeContainer}>
                    <div className={`${styles.statusBadge} ${styles.inProcess}`}>
                        <span className={styles.statusDot} />
                        IN PROCESS
                    </div>
                    <div className={`${styles.statusBadge} ${styles.submitted}`}>
                        <span className={styles.statusDot} />
                        SUBMITTED
                    </div>
                </div>

                <h2 className={styles.title}>
                    Innovations for Defence Excellence (IDEX)
                </h2>

                <div className={`glass-card ${styles.card}`}>
                    <p className={styles.description}>
                        <strong>IDEX (Innovations for Defence Excellence)</strong>{" "}
                        programme — India&apos;s flagship initiative to achieve self-reliance
                        in defence through indigenous innovation &amp; the programme
                        supports startups and Individual innovators developing
                        indigenous technologies to strengthen India&apos;s defence
                        capabilities and accelerate the vision of Atmanirbhar Bharat
                        in defence.
                    </p>
                    <p className={styles.description}>
                        Our Mission &quot;Bharat Smart Personnel Protective Equipment is
                        currently under review in the{" "}
                        <strong>IDEX (Innovations for Defence Excellence)</strong>{" "}
                        programme. Our mission is to enhance soldier survivability
                        and situational awareness through the development of
                        indigenous next-generation smart protective systems.
                    </p>
                </div>

                <div className={styles.badges}>
                    <div className={styles.infoBadge}>🇮🇳 Make in India</div>
                    <div className={styles.infoBadge}>🪖 Defence Innovation</div>
                    <div className={styles.infoBadge}>⚙️ Atmanirbhar Bharat</div>
                </div>
            </div>
        </section>
    );
}
