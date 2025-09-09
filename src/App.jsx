import React, { useEffect, useState } from "react";
import Navbar from "./components/Navbar.jsx";
import Hero from "./components/Hero.jsx";
import AgencyStatement from "./components/AgencyStatement.jsx";

export default function App() {
  const [theme, setTheme] = useState(() => {
    try {
      const t = localStorage.getItem("theme");
      if (t === "light" || t === "dark") return t;
      return window.matchMedia("(prefers-color-scheme: dark)").matches
        ? "dark"
        : "light";
    } catch {
      return "light";
    }
  });

  useEffect(() => {
    const root = document.documentElement;
    const isDark = theme === "dark";

    // Flip the root class (Tailwind dark mode)
    root.classList.toggle("dark", isDark);

    // Ensure the page backdrop updates instantly, even outside React
    document.body.style.backgroundColor = isDark ? "#0a0a0a" : "#ffffff";
    root.style.colorScheme = isDark ? "dark" : "light";

    try {
      localStorage.setItem("theme", theme);
    } catch {}
  }, [theme]);

  return (
    <>
      <Navbar theme={theme} setTheme={setTheme} />
      <Hero theme={theme} />
      <AgencyStatement />
    </>
  );
}