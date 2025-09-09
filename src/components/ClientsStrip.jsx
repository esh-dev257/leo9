import React from "react";
import { motion } from "framer-motion";

const logos = ["P&G", "FAB", "KPIT", "TATA", "BMW", "SONY", "HUGGIES", "ETON"];

function Logo({ label }) {
  // Placeholder SVG “logo” – swap with your real SVGs or <img src="/logos/sony.svg" />
  return (
    <div className="h-7 w-28 shrink-0 flex items-center justify-center text-neutral-700 dark:text-neutral-300">
      <svg viewBox="0 0 100 24" className="h-7 w-28">
        <rect
          width="100"
          height="24"
          fill="currentColor"
          opacity="0.08"
          rx="3"
        />
        <text
          x="50"
          y="16"
          textAnchor="middle"
          fontSize="9"
          fill="currentColor"
        >
          {label}
        </text>
      </svg>
    </div>
  );
}

export default function ClientsStrip() {
  const Row = () => (
    <div className="flex items-center gap-12 pr-12">
      {logos.map((l) => (
        <Logo key={l} label={l} />
      ))}
    </div>
  );

  return (
    <section
      className="border-t border-neutral-200/70 py-8 dark:border-neutral-800"
      aria-label="Client logos"
    >
      <div className="container-pad">
        {/* Animated tagline */}
        <motion.p
          initial={{ y: 12, opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          viewport={{ once: true, amount: 0.6 }}
          transition={{ duration: 0.5 }}
          className="mb-4 text-sm text-neutral-700 dark:text-neutral-300"
        >
          Your trusted UI UX design agency.
        </motion.p>

        {/* Marquee slider */}
        <div className="relative group">
          {/* Soft fades on edges for both themes */}
          <div className="pointer-events-none absolute inset-y-0 left-0 w-16 bg-gradient-to-r from-white to-transparent dark:from-neutral-950" />
          <div className="pointer-events-none absolute inset-y-0 right-0 w-16 bg-gradient-to-l from-white to-transparent dark:from-neutral-950" />

          <div className="overflow-hidden">
            <div className="flex min-w-max items-center grayscale opacity-90 transition hover:grayscale-0 hover:opacity-100">
              {/* Duplicate track so -50% shift loops seamlessly */}
              <div
                className="
                  flex
                  animate-[marquee_24s_linear_infinite]
                  motion-reduce:animate-none
                  group-hover:[animation-play-state:paused]
                "
                aria-hidden="true"
              >
                <Row />
                <Row />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
