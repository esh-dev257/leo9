import React from "react";
import { motion } from "framer-motion";

function FloatingDot({
  size = 16,
  x = 0,
  y = 0,
  color = "#ff6b6f",
  delay = 0,
  drift = 16,
  duration = 6,
}) {
  return (
    <motion.span
      className="pointer-events-none absolute rounded-full"
      style={{
        width: size,
        height: size,
        left: x,
        top: y,
        backgroundColor: color,
      }}
      initial={{ opacity: 0.95, x: 0, y: 0, scale: 1 }}
      animate={{
        x: [0, drift, 0, -drift, 0],
        y: [0, -drift * 0.7, 0, drift * 0.5, 0],
        rotate: [0, 6, 0, -6, 0],
        scale: [1, 1.06, 1, 0.98, 1],
        filter: [
          "blur(0px)",
          "blur(0.4px)",
          "blur(0px)",
          "blur(0.3px)",
          "blur(0px)",
        ],
      }}
      transition={{
        delay,
        duration,
        times: [0, 0.25, 0.5, 0.75, 1],
        repeat: Infinity,
        ease: "easeInOut",
      }}
    />
  );
}

function LeftNode() {
  return (
    <div className="relative">
      <div className="absolute -bottom-3 left-1/2 h-6 w-28 -translate-x-1/2 rounded-full bg-black/60 blur-[1px]" />
      <div className="relative h-28 w-28 rounded-full border border-neutral-800 bg-white dark:border-neutral-200">
        <div className="absolute left-1/2 top-1/2 h-6 w-6 -translate-x-1/2 -translate-y-1/2 rounded-full bg-violet-400" />
        <div className="absolute -top-4 -left-3 h-14 w-14 rounded-full bg-rose-500/90" />
      </div>
    </div>
  );
}

function CenterNode() {
  return (
    <div className="relative">
      <div className="absolute -bottom-4 left-1/2 h-7 w-40 -translate-x-1/2 rounded-full bg-black/70 blur-[1px]" />
      <div className="relative h-40 w-40 rounded-full border border-neutral-800 bg-white dark:border-neutral-200">
        <div className="absolute inset-2 rounded-full border border-neutral-300" />
        <div
          className="absolute inset-[18%] rounded-full"
          style={{
            backgroundColor: "#7c3aed",
            clipPath: "polygon(0% 0%,100% 0%,100% 55%,0% 45%)",
          }}
        />
        <div
          className="absolute inset-[18%] rounded-full"
          style={{
            backgroundColor: "#f43f5e",
            clipPath: "polygon(0% 52%,100% 45%,100% 100%,0% 100%)",
          }}
        />
      </div>
    </div>
  );
}

function RightNode() {
  return (
    <div className="relative">
      <div className="absolute -bottom-3 left-1/2 h-6 w-28 -translate-x-1/2 rounded-full bg-black/60 blur-[1px]" />
      <div className="relative h-28 w-28 rounded-full border border-neutral-800 bg-white dark:border-neutral-200" />
    </div>
  );
}

export default function AgencyStatement() {
  return (
    <section className="relative">
      <div className="container-pad py-16 md:py-24">
        <motion.h2
          initial={{ y: 18, opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          viewport={{ once: true, amount: 0.6 }}
          transition={{ duration: 0.55 }}
          className="max-w-4xl text-3xl font-extrabold leading-tight tracking-tight sm:text-5xl md:text-6xl text-balance"
        >
          We are a global creative agency that
          <br className="hidden sm:block" /> combines design expertise with
          technology
          <br className="hidden sm:block" /> and intelligence.
        </motion.h2>

        {/* Orb pipeline graphic */}
        <div className="relative mt-16 h-[260px] sm:h-[300px]">
          <div className="absolute left-0 right-0 top-1/2 h-px -translate-y-1/2 bg-neutral-700 dark:bg-neutral-300" />

          <div className="absolute left-[6%] top-1/2 -translate-y-1/2">
            <LeftNode />
          </div>

          <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2">
            <CenterNode />
          </div>

          <div className="absolute right-[6%] top-1/2 -translate-y-1/2">
            <RightNode />
          </div>

          {/* Animated, drifting dots */}
          <FloatingDot
            size={26}
            x={120}
            y={40}
            color="#a78bfa"
            delay={0.1}
            drift={18}
            duration={7.2}
          />
          <FloatingDot
            size={40}
            x={"72%"}
            y={70}
            color="#6366f1"
            delay={0.3}
            drift={22}
            duration={8}
          />
          <FloatingDot
            size={16}
            x={"60%"}
            y={110}
            color="#6366f1"
            delay={0.15}
            drift={14}
            duration={6.5}
          />
          <FloatingDot
            size={18}
            x={"36%"}
            y={150}
            color="#fca5a5"
            delay={0.25}
            drift={16}
            duration={6.8}
          />
          <FloatingDot
            size={22}
            x={340}
            y={210}
            color="#fda4af"
            delay={0.4}
            drift={20}
            duration={7.6}
          />
        </div>
      </div>
    </section>
  );
}
