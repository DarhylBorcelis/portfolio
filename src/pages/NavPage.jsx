import { Link } from "react-router-dom";

export default function NavPage({ items }) {
    const styles = {
        1: "mb-10 flex flex-col gap-4 rounded-3xl border border-slate-800 bg-slate-900/90 p-6 shadow-xl shadow-slate-900/20 sm:flex-row sm:items-center sm:justify-between",
        2: "text-sm uppercase tracking-[0.3em] text-sky-400",
        3: "mt-2 text-3xl font-semibold text-white",
        4: "flex flex-wrap gap-3 text-sm font-medium text-slate-200",
        5: "rounded-full border border-slate-700 bg-slate-800/90 px-4 py-2 transition hover:bg-slate-700"
    }

    return (
        <header className={styles[1]}>
            <div>
                <p className={styles[2]}>Portfolio Overview</p>
                <h1 className={styles[3]}>idk</h1>
            </div>

            <nav className={styles[4]}>
                {items.map((item) => (
                    <Link
                        key={item.path}
                        className={styles[5]}
                        to={item.path}
                    >
                        {item.name}
                    </Link>
                ))}
            </nav>
        </header>
    );
}