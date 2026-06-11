"use client";

import { useEffect, useRef } from "react";
import { motion, useInView, useScroll, useTransform } from "framer-motion";
import styles from "./VisualViewSection.module.css";

const VIDEO_SRC = "/videos/solution-demo.mp4";

export default function VisualViewSection() {
    const sectionRef = useRef<HTMLElement>(null);
    const videoRef = useRef<HTMLVideoElement>(null);
    const isInView = useInView(sectionRef, { amount: 0.45 });
    const { scrollYProgress } = useScroll({
        target: sectionRef,
        offset: ["start end", "end start"],
    });

    const width = useTransform(
        scrollYProgress,
        [0.08, 0.4, 0.72],
        ["68vw", "86vw", "calc(100vw - var(--rail-offset))"]
    );
    const height = useTransform(scrollYProgress, [0.08, 0.42, 0.72], ["46vh", "64vh", "100vh"]);
    const borderRadius = useTransform(scrollYProgress, [0.08, 0.45, 0.72], [36, 18, 0]);
    const y = useTransform(scrollYProgress, [0.08, 0.45], [72, 0]);
    const overlayOpacity = useTransform(scrollYProgress, [0.08, 0.4, 0.72], [0.42, 0.16, 0.08]);
    const copyOpacity = useTransform(scrollYProgress, [0, 0.16, 0.28], [0, 1, 0]);

    useEffect(() => {
        const video = videoRef.current;

        if (!video) {
            return;
        }

        if (isInView) {
            video.currentTime = video.currentTime > 0 ? video.currentTime : 0;
            video.muted = false;
            void video.play().catch(() => {
                video.muted = true;
                void video.play().catch(() => undefined);
            });
            return;
        }

        video.muted = true;
        video.pause();
    }, [isInView]);

    return (
        <section id="solution-video" ref={sectionRef} className={styles.section}>
            <motion.div className={styles.header} style={{ opacity: copyOpacity }}>
                <span className="section-label">Visual View</span>
                <h2 className={styles.title}>
                    Next-Generation Smart Protective
                    <br />
                    System{" "}
                    <span className="glow-text">For Modern Soliders.</span>
                </h2>
                <p className={styles.description}>
                    AI-enabled protective systems built for the modern battlefield.
                </p>
                <p className={styles.note}>This video is representative purpose only.</p>
            </motion.div>

            <div className={styles.stickyViewport}>
                <motion.div
                    className={styles.mediaShell}
                    style={{ width, height, borderRadius, y }}
                >
                    <motion.div className={styles.mediaOverlay} style={{ opacity: overlayOpacity }} />

                    <video
                        ref={videoRef}
                        className={styles.video}
                        src={VIDEO_SRC}
                        autoPlay
                        loop
                        controls
                        playsInline
                        preload="auto"
                    />
                </motion.div>
            </div>
        </section>
    );
}
