// src/components/ScrollDotsBridge.jsx
import React, { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";

function MovingDot({ leftPct = "50%", size = 40, bg = "#7c3aed", yRange = [0, 480], xRange = [0, 0], delay = 0 }) {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"], // 0 when section bottom hits top viewport, 1 when bottom leaves
  });

  const y = useTransform(scrollYProgress, [0, 1], yRange);
  const x = useTransform(scrollYProgress, [0, 1], xRange);
  const scale = useTransform(scrollYProgress, [0, 0.25, 1], [0.8, 1, 1]);
  const opacity = useTransform(scrollYProgress, [0, 0.05, 0.95, 1], [0, 1, 1, 0.95]);

  return (
    <div ref={ref} className="pointer-events-none absolute inset-0">
      <motion.span
        style={{ y, x, left: leftPct }}
        className="absolute top-0 -translate-x-1/2 rounded-full"
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ delay, duration: 0.6 }}
      >
        <span
          className="block"
          style={{
            width: size,
            height: size,
            background: bg,
            borderRadius: "9999px",
            boxShadow: "0 8px 20px rgba(0,0,0,0.15)",
          }}
        />
      </motion.span>
    </div>
  );
}

export default function ScrollDotsBridge() {
  return (
    <section className="relative h-[160vh]">
      {/* Sticky stage that keeps dots visible while the section scrolls */}
      <div className="sticky top-16 h-[calc(100vh-4rem)]">
        <div className="container-pad relative h-full">
          {/* Three animated dots that drift downward into the next section */}
          {/* Purple (center / largest) */}
          <MovingDot
            leftPct="42%"
            size={92}
            bg="#7c3aed"
            yRange={[0, 520]}
            xRange={[0, -40]}
            delay={0.05}
          />
          {/* Blue */}
          <MovingDot
            leftPct="58%"
            size={60}
            bg="#4f46e5"
            yRange={[0, 440]}
            xRange={[0, 18]}
            delay={0.12}
          />
          {/* Red */}
          <MovingDot
            leftPct="24%"
            size={58}
            bg="#ef4444"
            yRange={[0, 600]}
            xRange={[0, -20]}
            delay={0.09}
          />
        </div>
      </div>
    </section>
  );
}