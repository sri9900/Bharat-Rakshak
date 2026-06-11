"use client";

import { motion } from "framer-motion";

export default function ScrollCue() {
    const scrollToNext = () => {
        const nextSection = document.getElementById("problem");
        if (nextSection) {
            nextSection.scrollIntoView({ behavior: "smooth" });
        }
    };

    return (
        <motion.button
            onClick={scrollToNext}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1, duration: 0.8 }}
            className="interactive group"
            style={{
                position: "relative",
                marginTop: "6vh",
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                gap: "12px",
                background: "transparent",
                border: "none",
                cursor: "pointer",
                zIndex: 100,
            }}
        >
            {/* Scroll To Explore Text */}
            <span
                style={{
                    fontFamily: "var(--font-heading)",
                    fontSize: "0.75rem",
                    letterSpacing: "0.3em",
                    textTransform: "uppercase",
                    color: "var(--text-secondary)",
                    transition: "color 0.3s ease",
                }}
                className="group-hover:text-[var(--accent-cyan)]"
            >
                Scroll to Explore
            </span>

            {/* Scroll Icon (Vertical Pill) */}
            <div
                style={{
                    width: "24px",
                    height: "40px",
                    borderRadius: "12px",
                    border: "1.5px solid rgba(255, 255, 255, 0.4)",
                    display: "flex",
                    justifyContent: "center",
                    paddingTop: "6px",
                    background: "rgba(16, 27, 35, 0.5)",
                    boxShadow: "0 0 10px rgba(255, 255, 255, 0.1)",
                    transition: "border-color 0.3s ease, box-shadow 0.3s ease",
                }}
                className="group-hover:border-[var(--accent-cyan)] group-hover:shadow-[0_0_15px_rgba(255,255,255,0.3)]"
            >
                {/* Animating Line inside */}
                <motion.div
                    animate={{
                        y: [0, 16],
                        opacity: [0, 1, 0]
                    }}
                    transition={{
                        repeat: Infinity,
                        duration: 1.5,
                        ease: "circOut"
                    }}
                    style={{
                        width: "3px",
                        height: "8px",
                        borderRadius: "2px",
                        background: "var(--accent-cyan)",
                    }}
                />
            </div>
        </motion.button>
    );
}
