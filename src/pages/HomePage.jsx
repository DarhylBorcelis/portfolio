import heroImage from "../assets/hero.png";

// ----- Helper components -----
function InfoItem({ label, value }) {
    const styles = {
        1: "text-sm uppercase tracking-[0.3em] text-slate-500",
        2: "mt-1 text-slate-200"
    }

    return (
        <div>
            <p className={styles[1]}>{label}</p>
            <p className={styles[2]}>{value}</p>
        </div >
    );
}

function OverviewCard({ title, children }) {
    const styles = {
        1: "rounded-3xl border border-slate-800 bg-slate-950/70 p-6",
        2: "text-2xl font-semibold text-white",
        3: "mt-3 text-slate-300"
    }

    return (
        <article className={styles[1]}>
            <h3 className={styles[2]}>{title}</h3>
            <p className={styles[3]}>{children}</p>
        </article>
    );
}

// ----- Sections -----
function HeroSection() { // Needs InfoItem
    const styles = {
        1: "sticky top-6 h-fit rounded-3xl border border-slate-800 bg-slate-900/95 p-6 shadow-2xl shadow-slate-950/30",
        2: "space-y-6",
        3: "h-40 w-40 rounded-full border-4 border-slate-700 object-cover",
        4: "space-y-2 text-slate-200",
        5: "text-sm uppercase tracking-[0.3em] text-sky-400",
        6: "text-3xl font-semibold text-white",
        7: "text-sm text-slate-400",
        8: "space-y-4 rounded-3xl border border-slate-800 bg-slate-950/70 p-4"
    }

    return (
        <aside className={styles[1]}>
            <div className={styles[2]}>
                {/* My Image */}
                <img src={heroImage} alt="Profile" className={styles[3]} />

                {/* My Information */}
                <div className={styles[4]}>
                    <p className={styles[5]}>Hello, I am</p>
                    <h1 className={styles[6]}>Darhyl C. Borcelis</h1>
                    <p className={styles[7]}>Backend Developer, Game Developer, Frontend Developer</p>
                </div>

                {/* My Contact Information */}
                <div className={styles[8]}>
                    <InfoItem label="Location" value="Sitio Bukal Ng Buhay Brgy. Delapaz" />
                    <InfoItem label="Tools" value="Python, JavaScript, React" />
                    <InfoItem label="Email" value="darhylborcelis002@gmail.com" />
                </div>
            </div>
        </aside>
    );
}

function OverviewSection() { // Needs OverviewCard
    const styles = {
        1: "space-y8 rounded-3xl border border-slate-800 bg-slate-900/95 p-6 shadow-2xl shadow-slate-950/30",
        2: "space-y-4",
        3: "text-sm uppercase tracking-[0.3em] text-sky-400",
        4: "text-4xl font-semibold text-white",
        5: "max-w-3xl text-slate-300",
        6: "grid gap-6 lg:grid-cols-2"
    }

    return (
        <section className={styles[1]}>
            {/* Section Content */}
            <div className={styles[2]}>
                <p className={styles[3]}>Portfolio overview</p>
                <h2 className={styles[4]}>What you’ll find here</h2>
                <p className={styles[5]}>Idk</p>
            </div>

            {/* Section Cards */}
            <div className={styles[6]}>
                <OverviewCard title="Projects">Projects help</OverviewCard>
                <OverviewCard title="Skills">Skills help</OverviewCard>
                <OverviewCard title="About">About help</OverviewCard>
                <OverviewCard title="Contact">Contact help</OverviewCard>
            </div>
        </section>
    );
}



export default function HomePage() {
    const styles = {
        1: "grid gap-10 lg:grid-cols-[360px_minmax(0,1fr)]"
    }

    return (
        <div className={styles[1]}>
            <HeroSection />
            <OverviewSection />
        </div>
    );
}
