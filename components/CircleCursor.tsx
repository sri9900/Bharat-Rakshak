"use client";

import { useState, useEffect, useCallback } from "react";

export default function CircleCursor() {
    const [position, setPosition] = useState({ x: 0, y: 0 });
    const [hidden, setHidden] = useState(true);
    const [linkHovered, setLinkHovered] = useState(false);
    const [clicked, setClicked] = useState(false);
    const [isMobile] = useState(() => {
        if (typeof navigator === "undefined") return false;
        return /iPhone|iPad|iPod|Android/i.test(navigator.userAgent);
    });

    const dotSize = 6;
    const ringSize = 32;
    const hoverScale = 1.5;
    const clickScale = 0.75;
    const animationDuration = 200;

    const onMouseMove = useCallback((e: MouseEvent) => {
        setPosition({ x: e.clientX, y: e.clientY });
        setHidden(false);
    }, []);

    useEffect(() => {
        if (isMobile) return;

        const onMouseEnter = () => setHidden(false);
        const onMouseLeave = () => setHidden(true);
        const onMouseDown = () => setClicked(true);
        const onMouseUp = () => setClicked(false);

        document.addEventListener("mousemove", onMouseMove);
        document.addEventListener("mouseenter", onMouseEnter);
        document.addEventListener("mouseleave", onMouseLeave);
        document.addEventListener("mousedown", onMouseDown);
        document.addEventListener("mouseup", onMouseUp);

        // Link hover detection
        const updateLinkHover = () => {
            document
                .querySelectorAll('a, button, [role="button"], .interactive')
                .forEach((el) => {
                    el.addEventListener("mouseenter", () => setLinkHovered(true));
                    el.addEventListener("mouseleave", () => setLinkHovered(false));
                });
        };
        updateLinkHover();

        const observer = new MutationObserver(updateLinkHover);
        observer.observe(document.body, { childList: true, subtree: true });

        return () => {
            document.removeEventListener("mousemove", onMouseMove);
            document.removeEventListener("mouseenter", onMouseEnter);
            document.removeEventListener("mouseleave", onMouseLeave);
            document.removeEventListener("mousedown", onMouseDown);
            document.removeEventListener("mouseup", onMouseUp);
            observer.disconnect();
        };
    }, [isMobile, onMouseMove]);

    if (isMobile) return null;

    const currentScale = linkHovered ? hoverScale : clicked ? clickScale : 1;
    const transitionSpeed = `${animationDuration}ms`;

    return (
        <>
            {/* Dot */}
            <div
                style={{
                    position: "fixed",
                    left: 0,
                    top: 0,
                    width: `${dotSize}px`,
                    height: `${dotSize}px`,
                    backgroundColor: "#fff",
                    borderRadius: "50%",
                    transform: `translate(${position.x - dotSize / 2}px, ${position.y - dotSize / 2}px)`,
                    pointerEvents: "none",
                    zIndex: 10000,
                    mixBlendMode: "difference",
                    opacity: hidden ? 0 : 1,
                    transition: `opacity ${transitionSpeed} ease`,
                }}
            />
            {/* Ring */}
            <div
                style={{
                    position: "fixed",
                    left: 0,
                    top: 0,
                    width: `${ringSize}px`,
                    height: `${ringSize}px`,
                    border: "1px solid #fff",
                    borderRadius: "50%",
                    transform: `translate(${position.x - ringSize / 2}px, ${position.y - ringSize / 2}px) scale(${currentScale})`,
                    pointerEvents: "none",
                    zIndex: 9999,
                    mixBlendMode: "difference",
                    opacity: hidden ? 0 : 1,
                    transition: `all ${transitionSpeed} ease`,
                    backgroundColor: "transparent",
                }}
            />
        </>
    );
}
