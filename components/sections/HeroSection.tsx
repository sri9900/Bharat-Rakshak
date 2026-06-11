"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import type { Variants } from "framer-motion";
import dynamic from "next/dynamic";
import styles from "./HeroSection.module.css";

const ScrollCue = dynamic(() => import("@/components/ScrollCue"), { ssr: false });

const containerVariants: Variants = {
    hidden: {},
    show: {
        transition: {
            staggerChildren: 0.12,
            delayChildren: 0.2,
        },
    },
};

const itemVariants: Variants = {
    hidden: { opacity: 0, y: 18 },
    show: {
        opacity: 1,
        y: 0,
        transition: { duration: 0.55, ease: "easeOut" },
    },
};

export default function HeroSection() {
    const sectionRef = useRef<HTMLElement>(null);

    const { scrollY } = useScroll();
    const yHeroText = useTransform(scrollY, [0, 1000], [0, 70]);
    const opacityHeroText = useTransform(scrollY, [0, 700], [1, 0.9]);

    return (
        <section id="home" ref={sectionRef} className={styles.hero}>
            <motion.div
                className={styles.bgDrift}
                animate={{
                    x: [-18, 18, -18],
                    y: [-12, 12, -12],
                }}
                transition={{
                    duration: 24,
                    ease: "easeInOut",
                    repeat: Infinity,
                }}
            />

            <motion.div
                className={styles.content}
                style={{ y: yHeroText, opacity: opacityHeroText }}
                variants={containerVariants}
                initial="hidden"
                animate="show"
            >
                <motion.div variants={itemVariants} className={styles.badge}>
                    Mission 01
                </motion.div>

                <motion.h1 variants={itemVariants} className={styles.title}>
                    BHARAT SMART
                    <br />
                    <span className={styles.highlight}>Personnel Protective Equipment.</span>
                </motion.h1>

                <motion.p variants={itemVariants} className={styles.subtitle}>
                    Next-Generation AI/ML-Driven Personnel Protective Equipment
                    <br />
                    Enhancing Survivability & Real-Time Situational Awareness
                </motion.p>

                <motion.div variants={itemVariants} className={styles.gearIcons}>
                    {["Goggles", "Helmet", "Vest", "Boots", "Display"].map(
                        (gear) => (
                            <div key={gear} className={styles.gearBadge}>
                                {gear}
                            </div>
                        )
                    )}
                </motion.div>
            </motion.div>

            <ScrollCue />
        </section>
    );
}
