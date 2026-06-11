"use client";

import { useEffect, useRef } from "react";

interface GlowOrb {
    x: number;
    y: number;
    vx: number;
    vy: number;
    radius: number;
    color: string;
}

export default function MeshGradientBg() {
    const canvasRef = useRef<HTMLCanvasElement>(null);

    useEffect(() => {
        const canvas = canvasRef.current;
        if (!canvas) return;

        const ctx = canvas.getContext("2d");
        if (!ctx) return;

        let animationId: number;

        const resize = () => {
            canvas.width = window.innerWidth;
            canvas.height = window.innerHeight;
        };
        resize();
        window.addEventListener("resize", resize);

        // Create glow orbs
        const orbs: GlowOrb[] = [
            {
                x: canvas.width * 0.2,
                y: canvas.height * 0.3,
                vx: 0.3,
                vy: 0.2,
                radius: 300,
                color: "rgba(0, 216, 255, 0.07)",
            },
            {
                x: canvas.width * 0.8,
                y: canvas.height * 0.6,
                vx: -0.25,
                vy: -0.15,
                radius: 350,
                color: "rgba(60, 206, 217, 0.06)",
            },
            {
                x: canvas.width * 0.5,
                y: canvas.height * 0.8,
                vx: 0.15,
                vy: -0.3,
                radius: 250,
                color: "rgba(0, 216, 255, 0.05)",
            },
            {
                x: canvas.width * 0.1,
                y: canvas.height * 0.7,
                vx: 0.2,
                vy: 0.25,
                radius: 200,
                color: "rgba(60, 206, 217, 0.04)",
            },
        ];

        const animate = () => {
            ctx.clearRect(0, 0, canvas.width, canvas.height);

            orbs.forEach((orb) => {
                // Move orbs
                orb.x += orb.vx;
                orb.y += orb.vy;

                // Bounce off edges
                if (orb.x < -orb.radius) orb.x = canvas.width + orb.radius;
                if (orb.x > canvas.width + orb.radius) orb.x = -orb.radius;
                if (orb.y < -orb.radius) orb.y = canvas.height + orb.radius;
                if (orb.y > canvas.height + orb.radius) orb.y = -orb.radius;

                // Draw glow
                const gradient = ctx.createRadialGradient(
                    orb.x,
                    orb.y,
                    0,
                    orb.x,
                    orb.y,
                    orb.radius
                );
                gradient.addColorStop(0, orb.color);
                gradient.addColorStop(1, "transparent");

                ctx.beginPath();
                ctx.arc(orb.x, orb.y, orb.radius, 0, Math.PI * 2);
                ctx.fillStyle = gradient;
                ctx.fill();
            });

            animationId = requestAnimationFrame(animate);
        };

        animate();

        return () => {
            cancelAnimationFrame(animationId);
            window.removeEventListener("resize", resize);
        };
    }, []);

    return (
        <canvas
            ref={canvasRef}
            style={{
                position: "fixed",
                top: 0,
                left: 0,
                width: "100%",
                height: "100%",
                zIndex: 0,
                pointerEvents: "none",
            }}
        />
    );
}
