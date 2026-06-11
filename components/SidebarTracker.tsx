"use client";

import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import styles from "./SidebarTracker.module.css";

const sections = [
    { id: "home", title: "Innovation &" },
    { id: "problem", title: "PROBLEM" },
    { id: "solution", title: "SOLUTION" },
    { id: "solution-video", title: "VISUAL VIEW" },
    { id: "impact", title: "IMPACT" },
    { id: "idex", title: "IDEX" },
    { id: "about", title: "ABOUT" },
    { id: "connect", title: "CONNECT" },
];

export default function SidebarTracker() {
    const [activeId, setActiveId] = useState("home");
    const ITEM_HEIGHT = 68;
    const ANCHOR_INDEX = 2;

    useEffect(() => {
        const handleScroll = () => {
            const sectionElements = sections
                .map(s => document.getElementById(s.id))
                .filter(Boolean) as HTMLElement[];

            const viewportMiddle = window.innerHeight / 2;
            let currentActiveId = activeId;

            for (const el of sectionElements) {
                const rect = el.getBoundingClientRect();
                // If the middle of the screen falls within the top and bottom bounds of the section
                if (rect.top <= viewportMiddle && rect.bottom >= viewportMiddle) {
                    currentActiveId = el.id;
                    break; // Found the active section
                }
            }

            if (currentActiveId !== activeId) {
                setActiveId(currentActiveId);
            }
        };

        window.addEventListener("scroll", handleScroll, { passive: true });
        // Run once on mount to set initial state correctly
        handleScroll();

        return () => window.removeEventListener("scroll", handleScroll);
    }, [activeId]);

    const activeIndex = sections.findIndex(s => s.id === activeId);
    const safeActiveIndex = activeIndex === -1 ? 0 : activeIndex;
    const trackOffsetY = (ANCHOR_INDEX - safeActiveIndex) * ITEM_HEIGHT;
    const glowTop = ANCHOR_INDEX * ITEM_HEIGHT + ITEM_HEIGHT / 2;

    return (
        <aside className={styles.sidebar}>
            <div className={styles.labelsContainer}>

                {/* Fixed glow anchor; track moves underneath it */}
                <motion.div
                    className={styles.glowLight}
                    animate={{ top: glowTop }}
                    transition={{ type: "spring", stiffness: 100, damping: 30 }}
                    style={{
                        marginTop: "-24px",
                    }}
                />

                <motion.div
                    className={styles.labelsTrack}
                    animate={{ y: trackOffsetY }}
                    transition={{ type: "spring", stiffness: 120, damping: 24 }}
                >
                    {sections.map((section, idx) => {
                        const distance = Math.abs(idx - safeActiveIndex);
                        const opacity = distance === 0 ? 1 : distance === 1 ? 0.65 : distance === 2 ? 0.35 : 0.18;
                        const scale = distance === 0 ? 1 : distance === 1 ? 0.95 : 0.9;

                        return (
                            <div
                                key={section.id}
                                className={`${styles.labelItem} ${activeId === section.id ? styles.active : ""}`}
                                style={{ opacity, transform: `scale(${scale})` }}
                            >
                                <div className={styles.indicatorWrapper}>
                                    <span className={styles.indicator}>+</span>
                                </div>

                                <div className={styles.textContainer}>
                                    <span
                                        className={`${styles.title} ${section.id === "home" ? styles.homeTitle : ""}`}
                                    >
                                        {section.title}
                                    </span>
                                </div>
                            </div>
                        );
                    })}
                </motion.div>
            </div>
        </aside>
    );
}
