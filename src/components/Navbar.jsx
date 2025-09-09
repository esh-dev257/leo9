import React, { useEffect, useLayoutEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import { gsap } from "gsap";
import ThemeToggle from "./ThemeToggle.jsx";
import MobileMenu from "./MobileMenu.jsx";

const NavItem = ({ href = "#", children }) => (
  <a
    href={href}
    className="rounded-md px-3 py-2 text-sm font-medium hover:bg-neutral-100 dark:hover:bg-neutral-800"
  >
    {children}
  </a>
);

export default function Navbar({ theme, setTheme }) {
  const [scrolled, setScrolled] = useState(false);
  const [openServices, setOpenServices] = useState(false);
  const [openAbout, setOpenAbout] = useState(false);

  // refs for GSAP
  const servicesMenuRef = useRef(null);
  const aboutMenuRef = useRef(null);
  const contactShineRef = useRef(null);

  const servicesTl = useRef(null);
  const aboutTl = useRef(null);
  const contactTl = useRef(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useLayoutEffect(() => {
    // Prepare dropdowns (hidden by default)
    gsap.set(servicesMenuRef.current, { autoAlpha: 0, y: 8, scale: 0.98 });
    gsap.set(aboutMenuRef.current, { autoAlpha: 0, y: 8, scale: 0.98 });

    // Timelines for dropdowns
    servicesTl.current = gsap
      .timeline({ paused: true })
      .to(servicesMenuRef.current, {
        autoAlpha: 1,
        y: 0,
        scale: 1,
        duration: 0.2,
        ease: "power2.out",
      });

    aboutTl.current = gsap
      .timeline({ paused: true })
      .to(aboutMenuRef.current, {
        autoAlpha: 1,
        y: 0,
        scale: 1,
        duration: 0.2,
        ease: "power2.out",
      });

    // Contact shine baseline + timeline
    gsap.set(contactShineRef.current, { x: "-160%" });
    contactTl.current = gsap
      .timeline({ paused: true })
      .to(contactShineRef.current, {
        x: "160%",
        duration: 0.6,
        ease: "power2.out",
      });
  }, []);

  // Play/reverse dropdown animations on state change
  useEffect(() => {
    if (!servicesTl.current) return;
    openServices ? servicesTl.current.play() : servicesTl.current.reverse();
  }, [openServices]);

  useEffect(() => {
    if (!aboutTl.current) return;
    openAbout ? aboutTl.current.play() : aboutTl.current.reverse();
  }, [openAbout]);

  // Colored cards (visible in both themes)
  const serviceItems = [
    {
      title: "Design",
      desc: "Product, UI/UX, Research",
      light: "bg-rose-50 hover:bg-rose-100",
      dark: "dark:bg-rose-900/30 dark:hover:bg-rose-800/40",
    },
    {
      title: "Technology",
      desc: "Web, Mobile, Platforms",
      light: "bg-indigo-50 hover:bg-indigo-100",
      dark: "dark:bg-indigo-900/30 dark:hover:bg-indigo-800/40",
    },
    {
      title: "Marketing",
      desc: "Brand, Content, Growth",
      light: "bg-violet-50 hover:bg-violet-100",
      dark: "dark:bg-violet-900/30 dark:hover:bg-violet-800/40",
    },
  ];

  const aboutItems = [
    {
      title: "About Us",
      desc: "Our story & values",
      light: "bg-rose-50 hover:bg-rose-100",
      dark: "dark:bg-rose-900/30 dark:hover:bg-rose-800/40",
    },
    {
      title: "Team",
      desc: "Leaders & culture",
      light: "bg-indigo-50 hover:bg-indigo-100",
      dark: "dark:bg-indigo-900/30 dark:hover:bg-indigo-800/40",
    },
    {
      title: "Career",
      desc: "Join us",
      light: "bg-violet-50 hover:bg-violet-100",
      dark: "dark:bg-violet-900/30 dark:hover:bg-violet-800/40",
    },
  ];

  return (
    <header
      className={`sticky top-0 z-50 border-b bg-white/80 text-neutral-900 backdrop-blur-md transition-all dark:bg-neutral-900/80 dark:text-neutral-100 dark:border-neutral-800 ${
        scrolled ? "shadow-[0_2px_10px_rgba(0,0,0,0.06)]" : ""
      }`}
    >
      <div className="container-pad flex h-16 items-center justify-between">
        {/* Left: Logo + Desktop Nav */}
        <div className="flex items-center gap-3">
          <a href="/" className="flex items-center gap-2">
            <svg
              width="28"
              height="28"
              viewBox="0 0 24 24"
              className="text-current"
              aria-hidden="true"
            >
              <circle
                cx="12"
                cy="12"
                r="10"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.5"
              />
              <path
                d="M7 14c2 1 3 1 5-1 2 2 3 2 5 1M9 10l3-2 3 2"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
              />
            </svg>
            <span className="text-lg font-semibold">leo9</span>
          </a>

          <nav className="ml-2 hidden items-center gap-1 md:flex">
            <NavItem>Work</NavItem>

            {/* Services dropdown (GSAP controlled) */}
            <div
              className="relative"
              onMouseEnter={() => setOpenServices(true)}
              onMouseLeave={() => setOpenServices(false)}
            >
              <button
                className={`rounded-md px-3 py-2 text-sm font-medium hover:bg-neutral-100 dark:hover:bg-neutral-800 ${
                  openServices ? "text-pink-600" : ""
                }`}
                onClick={() => setOpenServices((v) => !v)}
                aria-expanded={openServices}
                aria-haspopup="menu"
              >
                Services{" "}
                <span className={`ml-1 ${openServices ? "inline" : "hidden"}`}>•</span>
              </button>

              <div
                ref={servicesMenuRef}
                className={`absolute left-0 mt-2 w-[560px] rounded-xl border border-neutral-200 bg-white p-4 shadow-lg dark:border-neutral-700 dark:bg-neutral-900 ${
                  openServices ? "pointer-events-auto" : "pointer-events-none"
                }`}
                aria-hidden={!openServices}
              >
                <div className="grid grid-cols-3 gap-3">
                  {serviceItems.map((i) => (
                    <a
                      key={i.title}
                      href="#"
                      className={`rounded-xl border border-transparent p-4 transition-colors ${i.light} ${i.dark}`}
                    >
                      <div className="text-sm font-semibold">{i.title}</div>
                      <div className="mt-1 text-xs text-neutral-700 dark:text-neutral-300">
                        {i.desc}
                      </div>
                    </a>
                  ))}
                </div>
              </div>
            </div>

            <NavItem>Clients</NavItem>

            {/* About dropdown (GSAP controlled) */}
            <div
              className="relative"
              onMouseEnter={() => setOpenAbout(true)}
              onMouseLeave={() => setOpenAbout(false)}
            >
              <button
                className={`rounded-md px-3 py-2 text-sm font-medium hover:bg-neutral-100 dark:hover:bg-neutral-800 ${
                  openAbout ? "text-pink-600" : ""
                }`}
                onClick={() => setOpenAbout((v) => !v)}
                aria-expanded={openAbout}
                aria-haspopup="menu"
              >
                About{" "}
                <span className={`ml-1 ${openAbout ? "inline" : "hidden"}`}>•</span>
              </button>

              <div
                ref={aboutMenuRef}
                className={`absolute left-0 mt-2 w-[480px] rounded-xl border border-neutral-200 bg-white p-4 shadow-lg dark:border-neutral-700 dark:bg-neutral-900 ${
                  openAbout ? "pointer-events-auto" : "pointer-events-none"
                }`}
                aria-hidden={!openAbout}
              >
                <div className="grid grid-cols-3 gap-3">
                  {aboutItems.map((i) => (
                    <a
                      key={i.title}
                      href="#"
                      className={`rounded-xl border border-transparent p-4 transition-colors ${i.light} ${i.dark}`}
                    >
                      <div className="text-sm font-semibold">{i.title}</div>
                      <div className="mt-1 text-xs text-neutral-700 dark:text-neutral-300">
                        {i.desc}
                      </div>
                    </a>
                  ))}
                </div>
              </div>
            </div>

            <NavItem>Knowledge</NavItem>
          </nav>
        </div>

        {/* Right: Theme + CTA + Mobile */}
        <div className="flex items-center gap-2">
          <ThemeToggle theme={theme} setTheme={setTheme} />

          {/* Contact button: shine (GSAP) + lift (Framer Motion) */}
          <motion.a
            href="#"
            className="relative hidden overflow-hidden rounded-md bg-black px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-neutral-800 sm:inline-flex group"
            whileHover={{ y: -1, scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            onMouseEnter={() => contactTl.current?.restart()}
          >
            <span className="relative z-10">Contact</span>
            <span
              ref={contactShineRef}
              className="pointer-events-none absolute -inset-y-4 left-[-30%] z-0 h-[160%] w-1/3 rotate-12 bg-white/40 blur-md"
            />
          </motion.a>

          <MobileMenu theme={theme} setTheme={setTheme} />
        </div>
      </div>
    </header>
  );
}