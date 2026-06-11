"use client";

import { motion } from "framer-motion";
import styles from "./AboutSection.module.css";

const stages = [
    {
        stage: "Stage I",
        label: "Foundation",
        description:
            "Strengthening personnel protection with AI/ML-driven innovations. Smart Bulletproof Body Armor, Advanced Tactical Goggles, Battlefield Smart Combat Boots, Advanced Ballistic Helmets — integrated across topography-specific operational areas.",
        status: "current",
        missions: [
            {
                label: "Mission 01",
                title: "Bharat Smart PPE (TRL-3 to 4 Stage)",
                isActive: true,
            },
            {
                label: "Mission 02",
                title: "Smart Firearm (TRL-2 Stage)",
            },
        ],
    },
    {
        stage: "Stage II",
        label: "Expansion",
        description:
            "Next-generation weapons development, integrating AI/ML for precision, adaptability, and enhanced firepower across ground and aerial platforms.",
        status: "future",
        missions: [
            {
                label: "Mission 01",
                title: "AI Weapon Systems",
            },
        ],
    },
    {
        stage: "Stage III",
        label: "Advancement",
        description:
            "Establishing capabilities in jet engine and fighter aircraft innovation, marking a leap toward aerospace self-reliance and strategic autonomy.",
        status: "future",
        missions: [
            {
                label: "Mission 01",
                title: "Aerospace Autonomy",
            },
        ],
    },
];

export default function AboutSection() {
    return (
        <section id="about" className={`${styles.section} theme-light`}>
            <div className={styles.container}>
                <span className="section-label">About / Vision</span>
                <h2 className="section-title">
                    Building India&apos;s{" "}
                    <span className="glow-text">Defence Future</span>
                </h2>

                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: false, amount: 0.3 }}
                    transition={{ duration: 0.8, ease: "easeOut" }}
                    className={`glass-card ${styles.visionCard}`}
                >
                    <p className={styles.visionText}>
                        &ldquo;Initiated a proof-of-concept for a next-generation
                        cutting-edge technology of soldier protection system focused on
                        enhancing survivability and real-time situational awareness. The
                        system addresses critical vulnerabilities faced by frontline soldiers
                        in modern combat. By integrating protection with intelligent
                        feedback, it enhances survivability, improves tactical coordination,
                        and acts as a <strong>force multiplier</strong> in asymmetric and
                        high-intensity warfare environments.&rdquo;
                    </p>
                </motion.div>

                <h3 className={styles.roadmapTitle}>Strategic Roadmap</h3>

                <div className={styles.dashboardShell}>
                    <div className={styles.dashboardTopbar}>
                        <span className={styles.dashboardKicker}>Strategic Vision Goals</span>
                        <div className={styles.dashboardLegend}>
                            <span className={styles.legendItem}>
                                <span className={`${styles.legendDot} ${styles.legendDotLive}`} />
                                Live Mission
                            </span>
                        </div>
                    </div>

                    <div className={styles.desktopStoryline}>
                        <div className={styles.storyline}>
                        {stages.map((stage, i) => (
                            <motion.article
                                key={stage.stage}
                                initial={{ opacity: 0, y: 40 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: false, amount: 0.3 }}
                                transition={{ duration: 0.8, ease: "easeOut" }}
                                className={`${styles.storyChapter} ${i % 2 === 0 ? styles.storyChapterLeft : styles.storyChapterRight} ${styles[stage.status]}`}
                            >
                                <div className={styles.storyRail}>
                                    <span className={styles.storyStage}>
                                        {stage.stage}
                                    </span>
                                    <div className={`${styles.storyMarker} ${stage.status === "current" ? styles.storyMarkerCurrent : ""}`} />
                                    <span className={styles.storyIndex}>0{i + 1}</span>
                                </div>

                                <div className={styles.storyContent}>
                                    <div className={styles.panelHeader}>
                                        <span className={styles.panelCode}>Node 0{i + 1}</span>
                                        <span className={styles.panelState}>
                                            {stage.status === "current" ? "Operational" : "Queued"}
                                        </span>
                                    </div>

                                    <div className={styles.storyIntro}>
                                        <div className={styles.stageHeader}>
                                            <span className={styles.stageLabel}>{stage.label}</span>
                                            {stage.status === "current" && (
                                                <span className={styles.currentBadge}>CURRENT</span>
                                            )}
                                        </div>
                                        <p className={styles.stageDesc}>{stage.description}</p>
                                    </div>

                                    <div className={`${styles.storyMissions} ${styles.storyMissionsStacked}`}>
                                        {stage.missions.map((mission) => (
                                            <div
                                                key={mission.label}
                                                className={`${styles.missionReveal} ${styles.missionRevealStacked} ${mission.isActive ? styles.activeMission : ""}`}
                                            >
                                                <span className={`${styles.missionTag} ${mission.isActive ? styles.activeMissionTag : ""}`}>{mission.label}</span>
                                                <span className={styles.missionPill}>{mission.title}</span>
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            </motion.article>
                        ))}
                        </div>
                    </div>

                    <div className={styles.mobileRoadmap}>
                        {stages.map((stage, i) => (
                            <motion.article
                                key={`${stage.stage}-mobile`}
                                initial={{ opacity: 0, y: 28 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: false, amount: 0.2 }}
                                transition={{ duration: 0.7, ease: "easeOut" }}
                                className={`${styles.mobileCard} ${styles[stage.status]}`}
                            >
                                <div className={styles.mobileCardTop}>
                                    <div>
                                        <p className={styles.mobileEyebrow}>
                                            {stage.stage} / Node 0{i + 1}
                                        </p>
                                        <div className={styles.stageHeader}>
                                            <span className={styles.stageLabel}>{stage.label}</span>
                                            {stage.status === "current" && (
                                                <span className={styles.currentBadge}>CURRENT</span>
                                            )}
                                        </div>
                                    </div>
                                    <span className={styles.mobileState}>
                                        {stage.status === "current" ? "Operational" : "Queued"}
                                    </span>
                                </div>

                                <p className={styles.stageDesc}>{stage.description}</p>

                                <div className={styles.mobileMissions}>
                                    {stage.missions.map((mission) => (
                                        <div
                                            key={`${stage.stage}-${mission.label}-mobile`}
                                            className={`${styles.mobileMission} ${mission.isActive ? styles.activeMission : ""}`}
                                        >
                                            <span className={`${styles.missionTag} ${mission.isActive ? styles.activeMissionTag : ""}`}>
                                                {mission.label}
                                            </span>
                                            <span className={styles.missionPill}>{mission.title}</span>
                                        </div>
                                    ))}
                                </div>
                            </motion.article>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
}
