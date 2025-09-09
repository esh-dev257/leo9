// src/components/Pillars.jsx
import React from "react";
import { motion } from "framer-motion";

function PillarRow({ color = "#ef4444", label = "Design", delay = 0 }) {
  return (
    <motion.div
      initial={{ y: 18, opacity: 0 }}
      whileInView={{ y: 0, opacity: 1 }}
      viewport={{ once: true, amount: 0.5 }}
      transition={{ duration: 0.55, delay }}
      className="flex items-center gap-6"
    >
      {/* Dotted ring + color orb */}
      <div className="relative h-24 w-24 shrink-0">
        <div
          className="absolute inset-0 rounded-full border border-dotted"
          style={{ borderColor: "rgba(0,0,0,0.35)" }}
        />
        <div
          className="absolute left-1/2 top-1/2 h-16 w-16 -translate-x-1/2 -translate-y-1/2 rounded-full shadow-md"
          style={{ background: color, boxShadow: "0 8px 20px rgba(0,0,0,0.15)" }}
        />
      </div>

      <h3 className="text-5xl font-extrabold md:text-7xl">{label}</h3>
    </motion.div>
  );
}

export default function Pillars() {
  return (
    <section className="container-pad py-24 md:py-32">
      <div className="space-y-12 md:space-y-16">
        <PillarRow color="#ef4444" label="Design" delay={0.05} />
        <PillarRow color="#4f46e5" label="Technology" delay={0.15} />
        <PillarRow color="#7c3aed" label="Marketing" delay={0.25} />
      </div>
    </section>
  );
}