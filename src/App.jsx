import { Routes, Route } from "react-router-dom";
import HomePage from "./pages/HomePage.jsx";
import AboutPage from "./pages/AboutPage.jsx";
import ProjectsPage from "./pages/ProjectsPage.jsx";
import NavPage from "./pages/NavPage.jsx";

const navItems = [
  { name: "Home", path: "/" },
  { name: "About", path: "/about" },
  { name: "Projects", path: "/projects" },
  { name: "Contact", path: "/contract" },
];

export default function App() {
  const styles = {
    1: "min-h-screen bg-slate-950 text-slate-100",
    2: "mx-auto max-w-6xl px-4 py-8 sm:px-6 lg:px-8",
    3: "rounded-xl border border-slate-800 bg-slate-900/90 p-4 shadow-lg shadow-slate-900/20"
  }

  return (
    <div className={styles[1]}>
      <div className={styles[2]}>
        <NavPage items={navItems} />

        <main className={styles[3]}>
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/about" element={<AboutPage />} />
            <Route path="/projects" element={<ProjectsPage />} />
          </Routes>
        </main>
      </div>
    </div>
  );
}