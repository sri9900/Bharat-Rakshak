export default function DebugScroll() {
    if (typeof window === "undefined") return null;

    const handleDebugScrollClick = () => {
        const ids = ["home", "problem", "solution", "impact", "idex"];
        ids.forEach((id) => {
            const el = document.getElementById(id);
            if (el) {
                const rect = el.getBoundingClientRect();
                console.log(`[DEBUG] ${id}: top=${rect.top}, bottom=${rect.bottom}, height=${rect.height}, offsetTop=${el.offsetTop}`);
            }
        });
    };

    return (
        <button
            id="debug-scroll-btn"
            onClick={handleDebugScrollClick}
            style={{ position: 'fixed', bottom: 10, right: 10, zIndex: 9999, background: 'red', color: 'white' }}
        >
            DEBUG SCRL
        </button>
    );
}
