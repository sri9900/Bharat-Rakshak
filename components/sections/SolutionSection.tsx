"use client";

import { useEffect, useState, useRef } from "react";
import styles from "./SolutionSection.module.css";

const gears = [
    {
        id: "goggles",
        number: "01",
        name: "Advanced Tactical Goggles",
        capability: "Enhanced Situational Awareness",
        description: "Equipped with an integrated HUD for real-time threat detection and AI-powered object recognition in low-visibility environments. The system overlays AR data directly into the operator's field of view, enabling immediate tactical coordination.",
        imageUrl: "https://images.unsplash.com/photo-1579546929518-9e396f3cc809?q=80&w=1000&auto=format&fit=crop"
    },
    {
        id: "helmet",
        number: "02",
        name: "Smart Ballistic Helmet",
        capability: "Intelligent Head Protection & Communication",
        description: "A next-generation combat helmet offering a real-time concussion monitoring and alert system. It integrates encrypted, seamless team communication and delivers 360-degree threat detection using advanced audio-spatial awareness technology.",
        imageUrl: "https://images.unsplash.com/photo-1542281286-9e0a16bb7366?q=80&w=1000&auto=format&fit=crop"
    },
    {
        id: "vest",
        number: "03",
        name: "Smart Ballistic Vest",
        capability: "Adaptive Body Protection & Health Monitoring",
        description: "Monitors critical operator vitals including heart rate, blood oxygen levels, and physiological stress in real-time. Features automated injury detection that fires instant trauma alerts back to command, overlaid on intelligent adaptive ballistic protection layers.",
        imageUrl: "https://images.unsplash.com/photo-1582139329536-e7284fece509?q=80&w=1000&auto=format&fit=crop"
    },
    {
        id: "boots",
        number: "04",
        name: "Smart Advanced Boots",
        capability: "Terrain Intelligence & Movement Tracking",
        description: "Built-in terrain sensing logic detects subsurface hazards including landmines and unstable ground. Integrates with GPS to dynamically optimize patrol routes while actively monitoring biomechanical fatigue through an array of pressure sensors.",
        imageUrl: "https://images.unsplash.com/photo-1517409088674-633004d808e0?q=80&w=1000&auto=format&fit=crop"
    },
    {
        id: "display",
        number: "05",
        name: "Wrist Display Unit",
        capability: "Centralized Command & Data Aggregation",
        description: "A hardened, tactical wrist-mounted command center anchoring all four peripheral gears. It functions as an encrypted, real-time intelligence dashboard, aggregating sensor data securely and facilitating squad-level data sharing on the fly.",
        imageUrl: "https://images.unsplash.com/photo-1550751827-4bd374c3f58b?q=80&w=1000&auto=format&fit=crop"
    },
];

export default function SolutionSection() {
    const [activeIndex, setActiveIndex] = useState(-1);
    const [revealedIndexes, setRevealedIndexes] = useState<number[]>([]);
    const sectionRef = useRef<HTMLElement>(null);
    const lastScrollYRef = useRef(0);
    const scrollDirectionRef = useRef<"up" | "down" | null>(null);
    const hasUserScrolledRef = useRef(false);

    useEffect(() => {
        lastScrollYRef.current = window.scrollY;

        const handleScroll = () => {
            const currentScrollY = window.scrollY;

            if (currentScrollY > lastScrollYRef.current) {
                scrollDirectionRef.current = "down";
                hasUserScrolledRef.current = true;
            } else if (currentScrollY < lastScrollYRef.current) {
                scrollDirectionRef.current = "up";
                hasUserScrolledRef.current = true;
            }

            lastScrollYRef.current = currentScrollY;

            const sectionTop = sectionRef.current?.offsetTop ?? 0;
            if (currentScrollY < sectionTop) {
                setRevealedIndexes([]);
                setActiveIndex(-1);
            }
        };

        window.addEventListener("scroll", handleScroll, { passive: true });

        // Intersection Observer to detect which text block is currently visible
        const observer = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting) {
                        const index = Number(entry.target.getAttribute("data-index"));
                        if (!isNaN(index)) {
                            setActiveIndex((prev) => prev !== index ? index : prev);

                            if (
                                hasUserScrolledRef.current &&
                                scrollDirectionRef.current === "down"
                            ) {
                                setRevealedIndexes((prev) => (
                                    prev.includes(index) ? prev : [...prev, index]
                                ));
                            }
                        }
                    }
                });
            },
            {
                // Trigger when a block is exactly in the middle of the viewport
                // We use -40% top and bottom so it only activates when the block is front and center
                rootMargin: "-40% 0px -40% 0px",
                threshold: 0
            }
        );

        const nodes = document.querySelectorAll(`.${styles.contentBlock}`);
        nodes.forEach((node) => observer.observe(node));

        return () => {
            window.removeEventListener("scroll", handleScroll);
            observer.disconnect();
        };
    }, []);

    return (
        <section id="solution" ref={sectionRef} className={styles.section}>
            <div className={styles.innerContainer}>
                <div className={styles.splitLayout}>

                    {/* LEFT: Sticky Image Pane */}
                    <div className={styles.stickyLeft}>
                        {gears.map((gear, idx) => (
                            <div
                                key={gear.id}
                                className={`${styles.imageWrapper} ${(activeIndex === idx || (activeIndex === -1 && idx === 0)) ? styles.activeImage : ""}`}
                                style={{ backgroundImage: `url(${gear.imageUrl})` }}
                            >
                                <div className={styles.imageOverlay} />

                                {/* Techy scanning lines/nodes */}
                                <div className={styles.crosshairTL}>+</div>
                                <div className={styles.crosshairTR}>+</div>
                                <div className={styles.crosshairBL}>+</div>
                                <div className={styles.crosshairBR}>+</div>
                            </div>
                        ))}
                    </div>

                    {/* RIGHT: Scrolling Text Pane */}
                    <div className={styles.scrollRight}>
                        <div className={styles.sectionHeader}>
                            <span className="section-label">THE SOLUTION SYSTEM</span>
                            <h2 className="section-title">
                                5 Smart Gears.<br /><span className="glow-text">One Network.</span>
                            </h2>
                        </div>

                        <div className={styles.cardsStack}>
                            {gears.map((gear, i) => (
                                <div
                                    key={gear.id}
                                    className={`${styles.contentBlock} ${activeIndex === i ? styles.activeBlock : ""} ${revealedIndexes.includes(i) ? styles.revealedBlock : ""}`}
                                    data-index={i}
                                >
                                    <div className={styles.curtainOverlay}>
                                        <span className={styles.curtainText}>Introducing<br/>{gear.name}</span>
                                    </div>
                                    <div className={styles.blockHeader}>
                                        <span className={styles.gearNumber}>{gear.number}</span>
                                        <div className={styles.progressLine}>
                                            <div
                                                className={styles.progressFill}
                                                style={{ width: activeIndex >= i ? '100%' : '0%' }}
                                            />
                                        </div>
                                    </div>
                                    <h3 className={styles.gearName}>{gear.name}</h3>
                                    <h4 className={styles.gearCapability}>{gear.capability}</h4>
                                    <p className={styles.gearDescription}>
                                        {gear.description}
                                    </p>
                                </div>
                            ))}

                            {/* Empty spacer at bottom so the last item can scroll into the middle of the screen */}
                            <div className={styles.spacer}></div>
                        </div>
                    </div>

                </div>
            </div>
        </section>
    );
}
