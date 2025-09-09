import React from "react";
import { motion } from "framer-motion";
import ParticlesNetwork from "./ParticlesNetwork.jsx";

const clientLogos = ["P&G", "FAB", "KPIT", "TATA", "BMW", "SONY", "HUGGIES", "ETON"];

function ClientLogo({ label }) {
  return (
    <div className="h-7 w-28 shrink-0 flex items-center justify-center text-neutral-700 dark:text-neutral-300">
      <svg viewBox="0 0 100 24" className="h-7 w-28">
        <rect width="100" height="24" fill="currentColor" opacity="0.08" rx="3" />
        <text x="50" y="16" textAnchor="middle" fontSize="9" fill="currentColor">
          {label}
        </text>
      </svg>
    </div>
  );
}

export default function Hero({ theme }) {
  const isDark = theme === "dark";

  return (
    <section className="relative overflow-hidden bg-white dark:bg-neutral-900">
      {/* Main hero content */}
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid min-h-[80vh] grid-cols-1 items-center gap-x-16 gap-y-12 py-16 lg:grid-cols-2 lg:gap-x-24">
          {/* Left: particles visual */}
          <div className="relative aspect-square w-full max-w-[500px] mx-auto lg:mx-0">
            <ParticlesNetwork dark={isDark} />
          </div>

          {/* Right: headline + subhead */}
          <div className="text-center lg:text-left">
            <motion.h1
              initial={{ y: 30, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.8, ease: "easeOut" }}
              className="text-5xl font-black tracking-tight text-neutral-900 dark:text-white sm:text-6xl lg:text-7xl xl:text-8xl"
            >
              <span className="block leading-[0.9]">Design</span>
              <span className="block leading-[0.9]">Transform</span>
              <span className="block leading-[0.9]">Accelerate</span>
            </motion.h1>

            <motion.p
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.2, duration: 0.6 }}
              className="mt-8 text-xl font-medium text-neutral-600 dark:text-neutral-300 lg:text-2xl"
            >
              Redefining user experiences through
              <br />
              Behavioural Science & AI
            </motion.p>
          </div>
        </div>
      </div>

      {/* Clients strip moved into Hero */}
      <div className="border-t border-neutral-200 dark:border-neutral-800 py-8">
        <div className="container-pad">
          <motion.p
            initial={{ y: 12, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            viewport={{ once: true, amount: 0.6 }}
            transition={{ duration: 0.5 }}
            className="mb-4 text-sm text-neutral-700 dark:text-neutral-300"
          >
            Your trusted UI UX design agency.
          </motion.p>

          <div className="relative group">
            {/* Soft fades on edges; matches the hero background */}
            <div className="pointer-events-none absolute inset-y-0 left-0 w-16 bg-gradient-to-r from-white to-transparent dark:from-neutral-900" />
            <div className="pointer-events-none absolute inset-y-0 right-0 w-16 bg-gradient-to-l from-white to-transparent dark:from-neutral-900" />

            <div className="overflow-hidden">
              <div className="flex min-w-max items-center grayscale opacity-90 transition hover:grayscale-0 hover:opacity-100">
                <div
                  className="
                    flex
                    animate-[marquee_24s_linear_infinite]
                    motion-reduce:animate-none
                    group-hover:[animation-play-state:paused]
                  "
                  aria-hidden="true"
                >
                  {/* Track A */}
                  <div className="flex items-center gap-12 pr-12">
                    {clientLogos.map((l) => (
                      <ClientLogo key={`a-${l}`} label={l} />
                    ))}
                  </div>
                  {/* Track B (duplicate for seamless loop) */}
                  <div className="flex items-center gap-12 pr-12">
                    {clientLogos.map((l) => (
                      <ClientLogo key={`b-${l}`} label={l} />
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Contact circle */}
      <div className="fixed bottom-8 right-8 z-40">
        <motion.div
          className="relative h-20 w-20 rounded-full bg-orange-500 shadow-lg cursor-pointer overflow-hidden"
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
        >
          {/* Lion mascot */}
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="text-2xl">🦁</div>
          </div>

          {/* Rotating contact text */}
          <svg className="absolute inset-0 h-full w-full animate-spin-slow" style={{ animationDuration: "10s" }}>
            <defs>
              <path id="circle-path" d="M 40,40 m -30,0 a 30,30 0 1,1 60,0 a 30,30 0 1,1 -60,0" />
            </defs>
            <text className="text-xs font-medium fill-white">
              <textPath href="#circle-path" startOffset="0%">
                contact • contact • contact •
              </textPath>
            </text>
          </svg>
        </motion.div>
      </div>
    </section>
  );
}