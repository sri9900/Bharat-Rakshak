"use client";

import { useEffect, useRef } from "react";
import styles from "./ImpactSection.module.css";

const impacts = [
    {
        metric: "40%",
        title: "Enhanced Survivability",
        description:
            "Real-time threat detection and adaptive protection significantly increase soldier survivability in combat zones.",
    },
    {
        metric: "3×",
        title: "Faster Medical Response",
        description:
            "Automated injury detection and vital sign alerts enable rapid evacuation and first aid within the critical golden hour.",
    },
    {
        metric: "360°",
        title: "Situational Awareness",
        description:
            "Integrated sensors across all gear provide complete environmental awareness, eliminating blind spots in the field.",
    },
    {
        metric: "5-in-1",
        title: "Force Multiplier",
        description:
            "A single interconnected PPE ecosystem replaces fragmented systems, amplifying individual soldier effectiveness across all domains.",
    },
    {
        metric: "Real-Time",
        title: "Tactical Coordination",
        description:
            "Encrypted data sharing and mission intelligence dashboards transform every patrol unit into a connected, coordinated force.",
    },
];

export default function ImpactSection() {
    const sectionRef = useRef<HTMLElement>(null);
    const cardsRef = useRef<(HTMLDivElement | null)[]>([]);

    useEffect(() => {
        const observer = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting) {
                        entry.target.classList.add(styles.visible);
                    } else {
                        entry.target.classList.remove(styles.visible);
                    }
                });
            },
            { threshold: 0.5 }
        );

        cardsRef.current.forEach((card) => {
            if (card) observer.observe(card);
        });

        return () => observer.disconnect();
    }, []);

    return (
        <section id="impact" ref={sectionRef} className={`${styles.section} theme-light`}>
            <div className={styles.container}>
                <span className="section-label">The Impact</span>
                <h2 className="section-title">
                    Transforming{" "}
                    <span className="glow-text">Battlefield Capability</span>
                </h2>
                <p className="section-description">
                    Every component of Bharat Smart PPE is designed to maximize operational
                    effectiveness and save lives where it matters most.
                </p>

                <div className={styles.impactTrack}>
                    {impacts.map((impact, i) => (
                        <div
                            key={i}
                            ref={(el) => { cardsRef.current[i] = el; }}
                            className={styles.impactCard}
                            style={{ transitionDelay: `${i * 0.1}s` }}
                        >
                            <div className={styles.metric}>{impact.metric}</div>
                            <div className={styles.cardContent}>
                                <h3 className={styles.cardTitle}>{impact.title}</h3>
                                <p className={styles.cardDesc}>{impact.description}</p>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
