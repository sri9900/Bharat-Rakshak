"use client";

import { motion, HTMLMotionProps } from "framer-motion";

interface GlowPillButtonProps extends HTMLMotionProps<"button"> {
    children: React.ReactNode;
    status?: "idle" | "loading" | "success" | "error";
}

export default function GlowPillButton({
    children,
    className,
    status = "idle",
    ...props
}: GlowPillButtonProps) {
    const isLit = status === "loading" || status === "success";
    const isError = status === "error";

    // Choose colors based on status (Green for active/success, Red for error, White for idle hover)
    const highlightColor = isError ? "#FF3333" : isLit ? "#00FF66" : "#FFF";
    const shadowColor = isError ? "rgba(255, 51, 51, 0.5)" : isLit ? "rgba(0, 255, 102, 0.5)" : "rgba(255,255,255,0.5)";
    const dropShadow = isError ? "drop-shadow(0 0 8px rgba(255, 51, 51, 0.8))" : isLit ? "drop-shadow(0 0 8px rgba(0, 255, 102, 0.8))" : "drop-shadow(0 0 8px rgba(255, 255, 255, 0.8))";
    const radialGlow = isError ? "rgba(255, 51, 51, 0.15)" : isLit ? "rgba(0, 255, 102, 0.15)" : "rgba(255,255,255,0.15)";

    return (
        <motion.button
            className={className}
            whileHover="hover"
            initial="initial"
            animate={isLit || isError ? "active" : undefined}
            variants={{
                initial: {
                    borderColor: "#333",
                    boxShadow: "inset 0 1px 1px rgba(255, 255, 255, 0.1), 0 10px 20px rgba(0, 0, 0, 0.5)"
                },
                hover: {
                    borderColor: "#555",
                    boxShadow: "inset 0 1px 1px rgba(255, 255, 255, 0.2), 0 10px 20px rgba(0, 0, 0, 0.6)"
                },
                active: {
                    borderColor: highlightColor,
                    boxShadow: `inset 0 1px 1px rgba(255, 255, 255, 0.1), 0 0 25px ${shadowColor}`
                }
            }}
            transition={{ duration: 0.3 }}
            style={{
                position: "relative",
                display: "inline-flex",
                alignItems: "center",
                height: "64px",
                padding: "0",
                borderRadius: "32px",
                background: "linear-gradient(180deg, #1A1A1A 0%, #0A0A0A 100%)",
                borderStyle: "solid",
                borderWidth: "1px",
                cursor: "none", /* Restoring cursor none for the custom tracker */
                overflow: "hidden",
                width: "100%",
                maxWidth: "340px",
            }}
            {...props}
        >
            {/* Left Cap (The Battery/Connector end) */}
            <div style={{
                position: "absolute",
                left: 0,
                top: 0,
                bottom: 0,
                width: "48px",
                background: "linear-gradient(90deg, #222 0%, #333 90%, #111 100%)",
                borderRight: "2px solid #000",
                zIndex: 2,
            }} />

            {/* Inner Glossy Screen / Chamber */}
            <motion.div style={{
                position: "absolute",
                left: "52px",
                right: "4px",
                top: "4px",
                bottom: "4px",
                borderRadius: "28px",
                background: "#080808",
                borderStyle: "solid",
                borderWidth: "1px",
                overflow: "hidden",
                zIndex: 1,
            }}
                variants={{
                    initial: { borderColor: "#1a1a1a" },
                    hover: { borderColor: "#333" },
                    active: { borderColor: highlightColor }
                }}
            >
                {/* Top Highlight for Glossy Glass effect */}
                <div style={{
                    position: "absolute",
                    top: 0,
                    left: "10%",
                    right: "10%",
                    height: "45%",
                    background: "linear-gradient(180deg, rgba(255, 255, 255, 0.1) 0%, rgba(255, 255, 255, 0) 100%)",
                    borderRadius: "28px 28px 0 0",
                    pointerEvents: "none",
                }} />

                {/* Background Hover Glow */}
                <motion.div
                    variants={{
                        hover: { opacity: 1 },
                        initial: { opacity: 0 }
                    }}
                    initial="initial"
                    animate={isLit || isError ? { opacity: 1 } : undefined}
                    style={{
                        position: "absolute",
                        inset: 0,
                        background: `radial-gradient(circle at center, ${radialGlow} 0%, transparent 60%)`,
                        pointerEvents: "none",
                        transition: "background 0.3s ease",
                    }}
                />
            </motion.div>

            {/* Content Container (Icon + Text) */}
            <div style={{
                position: "relative",
                zIndex: 10,
                display: "flex",
                alignItems: "center",
                width: "100%",
                paddingLeft: "70px", /* Clear the left cap */
                paddingRight: "24px",
                justifyContent: "flex-start",
                gap: "16px",
            }}>
                {/* Wire / Filament SVG Icon */}
                <motion.svg
                    width="32"
                    height="24"
                    viewBox="0 0 32 24"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                    style={{ flexShrink: 0 }}
                    initial="initial"
                    animate={isLit || isError ? "hover" : undefined}
                    variants={{
                        hover: { filter: dropShadow },
                        initial: { filter: "drop-shadow(0 0 0px rgba(255, 255, 255, 0))" }
                    }}
                >
                    <path
                        d="M0 12h12c0-4 6-4 6 0s-6 8-6 0 6-4 6 0h8"
                        stroke="#666"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                    />
                    {/* Glowing overlay path on hover */}
                    <motion.path
                        d="M0 12h12c0-4 6-4 6 0s-6 8-6 0 6-4 6 0h8"
                        stroke={highlightColor}
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        initial="initial"
                        animate={isLit || isError ? { pathLength: 1, opacity: 1 } : undefined}
                        variants={{
                            hover: { pathLength: 1, opacity: 1 },
                            initial: { pathLength: 0, opacity: 0 }
                        }}
                        transition={{ duration: 0.4, ease: "easeOut" }}
                    />
                </motion.svg>

                {/* Text Label */}
                <motion.span
                    initial="initial"
                    animate={isLit || isError ? {
                        color: highlightColor,
                        textShadow: `0 0 10px ${shadowColor}`
                    } : undefined}
                    variants={{
                        hover: {
                            color: highlightColor,
                            textShadow: `0 0 10px ${shadowColor}`
                        },
                        initial: {
                            color: "#888",
                            textShadow: "none"
                        }
                    }}
                    style={{
                        fontFamily: "inherit",
                        fontWeight: 600,
                        fontSize: "1.1rem",
                        letterSpacing: "0.15em",
                        textTransform: "uppercase",
                        transition: "color 0.3s ease, text-shadow 0.3s ease",
                    }}
                >
                    {children}
                </motion.span>
            </div>
        </motion.button>
    );
}
