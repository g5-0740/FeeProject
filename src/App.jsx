
import React, { useState, useEffect } from "react";
import { NavLink, Route, Routes, useLocation } from "react-router-dom";
import {
  Menu,
  X,
  Sparkles,
  Compass,
  BriefcaseBusiness,
  LayoutDashboard,
  FolderKanban,
  FileText,
  House,
  ArrowUpRight
} from "lucide-react";

import Home from "./pages/Home";
import Explore from "./pages/Explore";
import CareerCompass from "./pages/CareerCompass";
import ProjectLab from "./pages/ProjectLab";
import ResumeStudio from "./pages/ResumeStudio";
import Dashboard from "./pages/Dashboard";
import Toast from "./components/Toast";

const links = [
  { to: "/", label: "Home", icon: House, end: true },
  { to: "/explore", label: "Explore", icon: BriefcaseBusiness },
  { to: "/compass", label: "Career Compass", icon: Compass },
  { to: "/projects", label: "Project Lab", icon: FolderKanban },
  { to: "/resume", label: "Resume Studio", icon: FileText },
  { to: "/dashboard", label: "Dashboard", icon: LayoutDashboard }
];

export default function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    setMenuOpen(false);
  }, [location.pathname]);

  return (
    <div className="app-shell">
      <header className="topbar">
        <NavLink to="/" className="brand">
          <span className="brand-mark">
            <Sparkles size={19} />
          </span>
          <span>
            HYRA<span className="brand-light">.nova</span>
            <small>CAREER, MADE CLEAR</small>
          </span>
        </NavLink>

        <button
          className="mobile-menu icon-button"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle navigation"
        >
          {menuOpen ? <X /> : <Menu />}
        </button>

        <nav className={`nav-links ${menuOpen ? "nav-open" : ""}`}>
          {links.map(({ to, label, icon: Icon, end }) => (
            <NavLink
              key={to}
              to={to}
              end={end}
              className={({ isActive }) =>
                `nav-link ${isActive ? "active" : ""}`
              }
            >
              <Icon size={16} />
              <span>{label}</span>
            </NavLink>
          ))}
        </nav>

        <NavLink to="/dashboard" className="top-cta">
          My space <ArrowUpRight size={15} />
        </NavLink>
      </header>

      <main key={location.pathname} className="page-transition">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/explore" element={<Explore />} />
          <Route path="/compass" element={<CareerCompass />} />
          <Route path="/projects" element={<ProjectLab />} />
          <Route path="/resume" element={<ResumeStudio />} />
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="*" element={<Home />} />
        </Routes>
      </main>

      <footer className="footer">
        <div className="footer-brand">
          <span className="brand-mark small">
            <Sparkles size={14} />
          </span>
          HYRA Nova
        </div>
        <span>Made for the first step, not just the next job.</span>
        <span className="footer-note">
          Student project prototype · Sample opportunity data
        </span>
      </footer>

      <Toast />
    </div>
  );
}
