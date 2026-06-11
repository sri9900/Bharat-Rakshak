"use client";

import { useState, useEffect, useRef } from "react";
import GlowPillButton from "@/components/GlowPillButton";
import styles from "./ConnectSection.module.css";

type Interest =
    | ""
    | "investor"
    | "co-founder"
    | "team-member"
    | "defence-veteran"
    | "others";

const interestOptions: { value: Interest; label: string }[] = [
    { value: "investor", label: "Investor" },
    { value: "co-founder", label: "Co-founder" },
    { value: "team-member", label: "Team Member" },
    { value: "defence-veteran", label: "Defence Veteran" },
    { value: "others", label: "Others" },
];

const questionSets: Partial<Record<Exclude<Interest, "">, string[]>> = {
    investor: [
        "What interests you most about investing in this above mission?",
    ],
    "co-founder": [
        "Why do you want to be a part of defence technology Company ?",
        "What specific expertise or skills do you bring that align with defence technology innovation?",
        "Are you willing to commit full-time and take long-term risks to build this mission?",
    ],
    "team-member": [
        "What motivates you to join a defence-tech startup at this stage?",
        "What specific expertise or skills do you bring that align with above innovation mission?",
        "Describe a challenging problem you worked on and how you solved it?",
    ],
    "defence-veteran": [
        "How would you like to contribute to this above mission?",
    ],
    others: [
        "How would you like to contribute to this above mission?",
    ],
};

type FormData = {
    name: string;
    email: string;
    interest: Interest;
    q1: string;
    q2: string;
    q3: string;
    message: string;
};

export default function ConnectSection() {
    const sectionRef = useRef<HTMLElement>(null);
    const formRef = useRef<HTMLDivElement>(null);

    const [formData, setFormData] = useState<FormData>({
        name: "",
        email: "",
        interest: "" as Interest,
        q1: "",
        q2: "",
        q3: "",
        message: "",
    });
    const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
    const [errors, setErrors] = useState<Record<string, string>>({});
    const [submitError, setSubmitError] = useState("");

    useEffect(() => {
        const observer = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting) {
                        entry.target.classList.add(styles.visible);
                    }
                });
            },
            { threshold: 0.2 }
        );
        if (formRef.current) observer.observe(formRef.current);
        return () => observer.disconnect();
    }, []);

    const selectedQuestions = formData.interest
        ? questionSets[formData.interest] ?? []
        : [];
    const needsQuestions = selectedQuestions.length > 0;

    const validate = () => {
        const errs: Record<string, string> = {};
        if (!formData.name.trim()) errs.name = "Name is required";
        if (!formData.email.trim()) errs.email = "Email is required";
        else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email))
            errs.email = "Invalid email format";
        if (!formData.interest) errs.interest = "Please select your interest";
        if (!formData.message.trim()) errs.message = "Brief message is required";
        setErrors(errs);
        return Object.keys(errs).length === 0;
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!validate()) return;

        setStatus("loading");
        setSubmitError("");
        try {
            const res = await fetch("/api/contact", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(formData),
            });

            const data = await res.json().catch(() => null);

            if (res.ok) {
                setStatus("success");
                setSubmitError("");
                setFormData({ name: "", email: "", interest: "", q1: "", q2: "", q3: "", message: "" });
            } else {
                setStatus("error");
                setSubmitError(
                    data?.error || "Something went wrong. Please try again or email us directly."
                );
            }
        } catch {
            setStatus("error");
            setSubmitError("Unable to submit the form right now. Please try again.");
        }
    };

    const updateField = <K extends keyof FormData>(field: K, value: FormData[K]) => {
        setFormData((prev) => ({ ...prev, [field]: value }));
        if (errors[field]) setErrors((prev) => ({ ...prev, [field]: "" }));
    };

    return (
        <section id="connect" ref={sectionRef} className={styles.section}>
            <div ref={formRef} className={styles.container}>
                <span className="section-label">Join the Mission</span>
                <h2 className="section-title">
                    Let&apos;s <span className="glow-text">Connect</span>
                </h2>
                <p className="section-description">
                    Whether you&apos;re an investor, defence professional, or a potential
                    co-founder passionate about defence innovation — we&apos;d be glad to hear
                    from you.
                </p>
                <p className={styles.glowMessage}>
                    Join us in shaping the future of defence innovation
                </p>

                {status === "success" ? (
                    <div className={styles.successCard}>
                        <div className={styles.successIcon}>✓</div>
                        <h3>Message Sent Successfully</h3>
                        <p>Thank you for reaching out. We&apos;ll get back to you shortly.</p>
                        <button
                            className="btn-secondary"
                            onClick={() => setStatus("idle")}
                        >
                            Send Another
                        </button>
                    </div>
                ) : (
                    <form onSubmit={handleSubmit} className={styles.form}>
                        {/* Name */}
                        <div className={styles.field}>
                            <label className="form-label" htmlFor="connect-name">Name *</label>
                            <input
                                id="connect-name"
                                className={`form-input ${errors.name ? styles.inputError : ""}`}
                                type="text"
                                placeholder="Your full name"
                                value={formData.name}
                                onChange={(e) => updateField("name", e.target.value)}
                            />
                            {errors.name && <span className={styles.error}>{errors.name}</span>}
                        </div>

                        {/* Email */}
                        <div className={styles.field}>
                            <label className="form-label" htmlFor="connect-email">Email *</label>
                            <input
                                id="connect-email"
                                className={`form-input ${errors.email ? styles.inputError : ""}`}
                                type="email"
                                placeholder="your@email.com"
                                value={formData.email}
                                onChange={(e) => updateField("email", e.target.value)}
                            />
                            {errors.email && <span className={styles.error}>{errors.email}</span>}
                        </div>

                        {/* Interest */}
                        <div className={styles.field}>
                            <label className="form-label" htmlFor="connect-interest">Interest *</label>
                            <select
                                id="connect-interest"
                                className={`form-input ${errors.interest ? styles.inputError : ""}`}
                                value={formData.interest}
                                onChange={(e) => updateField("interest", e.target.value as Interest)}
                            >
                                <option value="">Select your interest</option>
                                {interestOptions.map((opt) => (
                                    <option key={opt.value} value={opt.value}>
                                        {opt.label}
                                    </option>
                                ))}
                            </select>
                            {errors.interest && (
                                <span className={styles.error}>{errors.interest}</span>
                            )}
                        </div>

                        {/* Conditional Questions */}
                        {needsQuestions && (
                            <div className={styles.questionsBlock}>
                                {selectedQuestions.map((q: string, i: number) => {
                                    const questionKey = `q${i + 1}` as "q1" | "q2" | "q3";

                                    return (
                                    <div key={i} className={styles.field}>
                                        <label className="form-label" htmlFor={`connect-q${i + 1}`}>
                                            {q}
                                        </label>
                                        <textarea
                                            id={`connect-q${i + 1}`}
                                            className="form-input"
                                            rows={3}
                                            placeholder="Your answer..."
                                            value={formData[questionKey]}
                                            onChange={(e) => updateField(questionKey, e.target.value)}
                                        />
                                    </div>
                                    );
                                })}
                            </div>
                        )}

                        {/* Brief Message */}
                        <div className={styles.field}>
                            <label className="form-label" htmlFor="connect-message">Brief Message *</label>
                            <textarea
                                id="connect-message"
                                className={`form-input ${errors.message ? styles.inputError : ""}`}
                                rows={4}
                                placeholder="Tell us briefly about your background..."
                                value={formData.message}
                                onChange={(e) => updateField("message", e.target.value)}
                            />
                            {errors.message && (
                                <span className={styles.error}>{errors.message}</span>
                            )}
                        </div>

                        <GlowPillButton
                            type="submit"
                            className={styles.submitBtn}
                            disabled={status === "loading"}
                            status={status}
                        >
                            SUBMIT
                        </GlowPillButton>

                        {status === "error" && (
                            <p className={styles.errorText}>{submitError}</p>
                        )}
                    </form>
                )}
            </div>
        </section>
    );
}
