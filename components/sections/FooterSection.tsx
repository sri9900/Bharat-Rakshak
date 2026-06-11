import styles from './FooterSection.module.css';

export default function FooterSection() {
    return (
        <section id="footer" className={styles.section}>
            <div className={styles.sunsetSky} aria-hidden="true">
                <div className={styles.cloudBandTop} />
                <div className={styles.cloudBandMid} />
                <div className={styles.cloudBandRight} />
            </div>

            <div className={styles.content}>
                <h1 className={styles.title}>BHARAT RAKSHAK</h1>
                <p className={styles.subtitle}>AI-Enabled Soldier System</p>
            </div>

            {/* Glowing Horizon */}
            <div className={styles.horizonContainer}>
                <div className={styles.horizonGlow}></div>
                <div className={styles.horizonCurve}></div>
            </div>
        </section>
    );
}
