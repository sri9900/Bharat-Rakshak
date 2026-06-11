"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { format } from "date-fns";

export default function ScrollingClock() {
    const [time, setTime] = useState(() => new Date());

    useEffect(() => {
        const interval = setInterval(() => {
            setTime(new Date());
        }, 1000);
        return () => clearInterval(interval);
    }, []);

    const hours = format(time, "HH");
    const minutes = format(time, "mm");
    const seconds = format(time, "ss");
    const ampm = format(time, "a");

    return (
        <div
            style={{
                display: "flex",
                alignItems: "center",
                gap: "0px",
                fontFamily: "'Orbitron', sans-serif",
                fontSize: "1.6rem", /* Match BHARAT SMART PPE size closer */
                color: "var(--text-primary)",
                letterSpacing: "1px",
                marginLeft: "20px" /* Space from Nav items */
            }}
        >
            <div style={{ display: "flex", alignItems: "center", gap: "0px" }}>
                <DigitBlock value={hours} />
                <span style={{ color: "rgba(255, 255, 255, 0.5)", paddingBottom: "4px", marginRight: "1px" }}>:</span>
                <DigitBlock value={minutes} />
                <span style={{ color: "rgba(255, 255, 255, 0.5)", paddingBottom: "4px", marginLeft: "1px", marginRight: "1px" }}>:</span>
                <DigitBlock value={seconds} />
            </div>
            <span
                style={{
                    fontSize: "0.9rem",
                    marginLeft: "4px",
                    marginTop: "3px",
                    color: "rgba(255, 255, 255, 0.7)",
                    fontFamily: "'Orbitron', sans-serif",
                    fontWeight: 500,
                    letterSpacing: "0.05em",
                }}
            >
                {ampm}
            </span>
        </div>
    );
}

function DigitBlock({ value }: { value: string }) {
    return (
        <div
            style={{
                position: "relative",
                height: "1.4em",
                width: "1.65em",
                overflow: "hidden",
                display: "flex",
                justifyContent: "center",
                transform: "translateZ(0)",
                WebkitTransform: "translateZ(0)",
                willChange: "transform, opacity",
            }}
        >
            <AnimatePresence initial={false}>
                <motion.span
                    key={value}
                    initial={{ y: "100%", opacity: 0 }}
                    animate={{ y: "0%", opacity: 1 }}
                    exit={{ y: "-100%", opacity: 0 }}
                    transition={{
                        type: "spring",
                        stiffness: 200,
                        damping: 20,
                        mass: 0.5,
                    }}
                    style={{ position: "absolute", display: "flex", alignItems: "center", justifyContent: "center", width: "100%", height: "100%", WebkitFontSmoothing: "antialiased" }}
                >
                    {value}
                </motion.span>
            </AnimatePresence>
        </div>
    );
}
