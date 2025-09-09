import React, { useEffect, useRef } from "react";
import { motion } from "framer-motion";
import { gsap } from "gsap";

export default function ThemeToggle({ theme, setTheme }) {
  const isDark = theme === "dark";
  const btnRef = useRef(null);
  const sunRef = useRef(null);
  const moonRef = useRef(null);
  const rippleRef = useRef(null);

  // Ensure correct icon visibility on mount/theme change
  useEffect(() => {
    if (isDark) {
      gsap.set(moonRef.current, { opacity: 1, scale: 1, rotate: 0 });
      gsap.set(sunRef.current, { opacity: 0, scale: 0.9, rotate: -90 });
    } else {
      gsap.set(sunRef.current, { opacity: 1, scale: 1, rotate: 0 });
      gsap.set(moonRef.current, { opacity: 0, scale: 0.9, rotate: 90 });
    }
    gsap.set(rippleRef.current, { scale: 0, opacity: 0, display: "none" });
  }, [isDark]);

  const handleClick = () => {
    const toDark = !isDark;
    setTheme(toDark ? "dark" : "light");

    const current = toDark ? sunRef.current : moonRef.current;
    const next = toDark ? moonRef.current : sunRef.current;

    const tl = gsap.timeline();
    tl.set(rippleRef.current, { display: "block", scale: 0.4, opacity: 0.35 })
      .to(
        rippleRef.current,
        { scale: 1.6, opacity: 0, duration: 0.55, ease: "power2.out" },
        0
      )
      .to(
        current,
        { y: 8, opacity: 0, rotate: 90, scale: 0.8, duration: 0.22, ease: "power2.inOut" },
        0
      )
      .fromTo(
        next,
        { y: -8, opacity: 0, rotate: -90, scale: 0.8 },
        { y: 0, opacity: 1, rotate: 0, scale: 1, duration: 0.28, ease: "power2.out" },
        0.05
      )
      .set(rippleRef.current, { display: "none" });
  };

  return (
    <motion.button
      ref={btnRef}
      className="relative inline-flex h-10 w-10 items-center justify-center rounded-full hover:bg-neutral-100 dark:hover:bg-neutral-800"
      aria-label="Toggle theme"
      title={isDark ? "Switch to light mode" : "Switch to dark mode"}
      onClick={handleClick}
      whileTap={{ scale: 0.96 }}
    >
      {/* Ripple */}
      <span
        ref={rippleRef}
        className="pointer-events-none absolute inset-0 rounded-full bg-black/10 dark:bg-white/10"
      />
      {/* Sun + Moon; GSAP controls visibility */}
      <svg
        ref={sunRef}
        width="20"
        height="20"
        viewBox="0 0 24 24"
        className="absolute text-neutral-900 dark:text-neutral-100"
      >
        <circle cx="12" cy="12" r="5" fill="currentColor" />
        <path
          d="M12 1v2M12 21v2M4.22 4.22l1.42 1.42M18.36 18.36l1.42 1.42M1 12h2M21 12h2M4.22 19.78l1.42-1.42M18.36 5.64l1.42-1.42"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
        />
      </svg>
      <svg
        ref={moonRef}
        width="20"
        height="20"
        viewBox="0 0 24 24"
        className="absolute text-neutral-900 dark:text-neutral-100"
      >
        <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" fill="currentColor" />
      </svg>
    </motion.button>
  );
}