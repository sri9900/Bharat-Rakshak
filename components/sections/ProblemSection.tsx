"use client";

import { useRef, useState, useEffect } from "react";
import { motion, useScroll, useTransform, MotionValue } from "framer-motion";
import styles from "./ProblemSection.module.css";

const problems = [
    {
        icon: "⚠️",
        number: "01",
        title: "Limited Situational Awareness",
        description:
            "Current PPE offers zero real-time battlefield intelligence, leaving soldiers blind to evolving threats and terrain hazards.",
    },
    {
        icon: "🔴",
        number: "02",
        title: "No Vital Signs Monitoring",
        description:
            "Existing gear cannot detect injuries, fatigue, or health deterioration — risking delayed medical response in critical moments.",
    },
    {
        icon: "📡",
        number: "03",
        title: "Communication Gaps",
        description:
            "Fragmented communication systems across units create coordination failures during high-intensity and asymmetric warfare.",
    },
    {
        icon: "🛡️",
        number: "04",
        title: "Static Protection Only",
        description:
            "Traditional ballistic gear provides passive defense with no adaptive threat response or intelligent alert systems.",
    },
    {
        icon: "⚖️",
        number: "05",
        title: "Cumbersome Payload & Integration",
        description:
            "Tacking assorted modern devices onto existing armor increases weight and snag hazards, degrading mobility and reducing endurance.",
    },
];

export default function ProblemSection() {
    const sectionRef = useRef<HTMLElement>(null);

    const { scrollYProgress } = useScroll({
        target: sectionRef,
        offset: ["start start", "end end"],
    });

    return (
        <section id="problem" ref={sectionRef} className={styles.section}>
            <div className={styles.stickyWrapper}>
                <div className={styles.innerContainer}>
                    {/* Left side — title + crosshair graphic */}
                    <div className={styles.leftCol}>
                        <span className={styles.label}>The Problem</span>
                        <h2 className={styles.heading}>
                            Current PPE<br />Falls Short
                        </h2>
                        {/* Crosshair / targeting circle */}
                        <div className={styles.crosshair}>
                            <CrosshairGraphic scrollYProgress={scrollYProgress} />
                        </div>
                    </div>

                    {/* Right side — accordion items */}
                    <div className={styles.rightCol}>
                        <div className={styles.counter}>
                            <CounterDisplay scrollYProgress={scrollYProgress} total={problems.length} />
                        </div>
                        <div className={styles.accordion}>
                            {problems.map((problem, i) => (
                                <AccordionItem
                                    key={i}
                                    index={i}
                                    total={problems.length}
                                    problem={problem}
                                    scrollYProgress={scrollYProgress}
                                />
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}

/* Accordion Item — expands when active, collapses otherwise */
function AccordionItem({
    index,
    total,
    problem,
    scrollYProgress,
}: {
    index: number;
    total: number;
    problem: (typeof problems)[0];
    scrollYProgress: MotionValue<number>;
}) {
    const segment = 1 / total;
    const start = index * segment;
    const end = (index + 1) * segment;

    // Is this item the active one?
    // We need to re-render the component when active state changes to trigger framer motion's height animation.
    const [active, setActive] = useState(false);

    useEffect(() => {
        const updateActive = (v: number) => {
            // For the last item, allow it to remain active even when exactly at the end
            const isCurrentlyActive = (index === total - 1 && v >= start) || (v >= start && v < end);
            setActive(isCurrentlyActive);
        };

        // Initial setup
        updateActive(scrollYProgress.get());

        // Subscribe to scroll changes
        const unsubscribe = scrollYProgress.on("change", updateActive);
        return () => unsubscribe();
    }, [scrollYProgress, index, start, end, total]);

    // Opacity for the description
    const descOpacity = useTransform(scrollYProgress, (v: number) => {
        const progress = (v - start) / segment;

        if (v < start || v >= end) {
            // Last item shouldn't fade out if we just reached the end
            if (index === total - 1 && v >= 1) return 1;
            return 0;
        }

        // First item starts fully visible instead of fading in
        if (index === 0 && progress < 0.15) return 1;

        if (progress < 0.15) return progress / 0.15;
        if (progress > 0.85) return (1 - progress) / 0.15;
        return 1;
    });

    // Active indicator line width
    const lineWidth = useTransform(scrollYProgress, (v: number) => {
        if (index === total - 1 && v >= start) return "100%";
        return v >= start && v < end ? "100%" : "0%";
    });

    // Title opacity — dimmer when not active
    const titleOpacity = useTransform(scrollYProgress, (v: number) => {
        if (index === total - 1 && v >= start) return 1;
        return v >= start && v < end ? 1 : 0.35;
    });

    return (
        <div className={styles.item}>
            {/* Active indicator line */}
            <motion.div className={styles.activeLine} style={{ width: lineWidth }} />

            {/* Row header — always visible */}
            <motion.div className={styles.itemHeader} style={{ opacity: titleOpacity }}>
                <span className={styles.itemNumber}>[{problem.number}]</span>
                <h3 className={styles.itemTitle}>{problem.title}</h3>
                <span className={styles.itemIcon}>{problem.icon}</span>
            </motion.div>

            {/* Expandable description */}
            <motion.div
                className={styles.itemBody}
                style={{ opacity: descOpacity }}
                animate={{
                    height: active ? "auto" : 0,
                }}
            >
                <p className={styles.itemDesc}>{problem.description}</p>
            </motion.div>
        </div>
    );
}

/* Rotating crosshair SVG */
function CrosshairGraphic({ scrollYProgress }: { scrollYProgress: MotionValue<number> }) {
    // Reverse rotation for outer vs inner elements creates a more mechanical feel
    const outerRotate = useTransform(scrollYProgress, [0, 1], [0, 360]);
    const innerRotate = useTransform(scrollYProgress, [0, 1], [0, -360]);
    const scale = useTransform(scrollYProgress, [0, 0.5, 1], [0.95, 1.05, 0.95]);
    const glowOpacity = useTransform(scrollYProgress, [0, 0.5, 1], [0.4, 0.8, 0.4]);

    return (
        <motion.div
            className={styles.crosshairContainer}
            style={{ scale }}
        >
            <svg
                viewBox="0 0 400 400"
                className={styles.crosshairSvg}
            >
                {/* Glow Filters */}
                <defs>
                    <filter id="neonGlow" x="-50%" y="-50%" width="200%" height="200%">
                        <feGaussianBlur stdDeviation="4" result="blur" />
                        <feMerge>
                            <feMergeNode in="blur" />
                            <feMergeNode in="SourceGraphic" />
                        </feMerge>
                    </filter>
                    <filter id="strongGlow" x="-50%" y="-50%" width="200%" height="200%">
                        <feGaussianBlur stdDeviation="8" result="blur" />
                        <feMerge>
                            <feMergeNode in="blur" />
                            <feMergeNode in="SourceGraphic" />
                        </feMerge>
                    </filter>

                    {/* Glowing flash spot on the ring */}
                    <radialGradient id="ringFlash" cx="50%" cy="50%" r="50%">
                        <stop offset="0%" stopColor="#00d8ff" stopOpacity="1" />
                        <stop offset="40%" stopColor="#00d8ff" stopOpacity="0.8" />
                        <stop offset="100%" stopColor="#00d8ff" stopOpacity="0" />
                    </radialGradient>
                </defs>

                {/* Outer Bracket Corners [ ] */}
                <g stroke="#00d8ff" strokeWidth="2" fill="none" opacity="0.6" filter="url(#neonGlow)">
                    {/* Top Left */}
                    <polyline points="70,110 70,70 110,70" />
                    {/* Top Right */}
                    <polyline points="290,70 330,70 330,110" />
                    {/* Bottom Left */}
                    <polyline points="70,290 70,330 110,330" />
                    {/* Bottom Right */}
                    <polyline points="290,330 330,330 330,290" />
                </g>

                {/* Static Outer Crosshairs Ticks */}
                <g stroke="#00d8ff" strokeWidth="1.5" opacity="0.8">
                    {/* Top */}
                    <line x1="200" y1="20" x2="200" y2="80" />
                    <line x1="190" y1="35" x2="210" y2="35" />
                    <line x1="190" y1="65" x2="210" y2="65" />

                    {/* Bottom */}
                    <line x1="200" y1="380" x2="200" y2="320" />
                    <line x1="190" y1="365" x2="210" y2="365" />
                    <line x1="190" y1="335" x2="210" y2="335" />

                    {/* Left */}
                    <line x1="20" y1="200" x2="80" y2="200" />
                    <line x1="35" y1="190" x2="35" y2="210" />
                    <line x1="65" y1="190" x2="65" y2="210" />

                    {/* Right */}
                    <line x1="380" y1="200" x2="320" y2="200" />
                    <line x1="365" y1="190" x2="365" y2="210" />
                    <line x1="335" y1="190" x2="335" y2="210" />
                </g>

                {/* Rotating Outer Thin Ring */}
                <motion.circle
                    cx="200" cy="200" r="140"
                    fill="none"
                    stroke="#00d8ff"
                    strokeWidth="1"
                    opacity="0.4"
                    style={{ rotate: outerRotate, transformOrigin: "200px 200px" }}
                />

                {/* Inner Tick Mark Ring */}
                <motion.g style={{ rotate: innerRotate, transformOrigin: "200px 200px" }}>
                    <circle
                        cx="200" cy="200" r="85"
                        fill="none"
                        stroke="#00d8ff"
                        strokeWidth="5"
                        strokeDasharray="2 6"
                        opacity="0.6"
                    />

                    {/* Targeting Triangles on the inner ring */}
                    <polygon points="200,105 205,115 195,115" fill="#00d8ff" />
                    <polygon points="200,295 205,285 195,285" fill="#00d8ff" />
                    <polygon points="105,200 115,195 115,205" fill="#00d8ff" />
                    <polygon points="295,200 285,195 285,205" fill="#00d8ff" />
                </motion.g>

                {/* Center Core HUD */}
                <g filter="url(#neonGlow)">
                    {/* Core Solid Ring */}
                    <circle cx="200" cy="200" r="45" fill="none" stroke="#00d8ff" strokeWidth="2" opacity="0.3" />
                    <circle cx="200" cy="200" r="35" fill="none" stroke="#00d8ff" strokeWidth="8" opacity="0.2" />
                    <circle cx="200" cy="200" r="28" fill="none" stroke="#00d8ff" strokeWidth="1.5" opacity="0.4" />
                    {/* Center Dot */}
                    <circle cx="200" cy="200" r="5" fill="#00d8ff" />
                </g>

                {/* Floating ambient light particles */}
                <motion.circle cx="280" cy="110" r="2" fill="#00d8ff" filter="url(#strongGlow)" style={{ opacity: glowOpacity }} />
                <motion.circle cx="340" cy="120" r="3" fill="#00d8ff" filter="url(#strongGlow)" style={{ opacity: glowOpacity }} />
                <motion.circle cx="270" cy="150" r="2" fill="#00d8ff" filter="url(#strongGlow)" style={{ opacity: glowOpacity }} />
            </svg>
        </motion.div>
    );
}

/* Counter display */
function CounterDisplay({ scrollYProgress, total }: { scrollYProgress: MotionValue<number>; total: number }) {
    const current = useTransform(scrollYProgress, (v: number) => {
        const idx = Math.min(Math.floor(v * total), total - 1);
        return `0${idx + 1}`;
    });

    return (
        <>
            <motion.span className={styles.counterCurrent}>{current}</motion.span>
            <span className={styles.counterDivider}>/</span>
            <span className={styles.counterTotal}>0{total}</span>
        </>
    );
}
