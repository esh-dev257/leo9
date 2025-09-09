import React, { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import ThemeToggle from "./ThemeToggle.jsx";
export default function MobileMenu({ theme, setTheme }) {
const [open, setOpen] = useState(false);

return (
<>
<button className="btn btn-ghost md:hidden" aria-label="Open menu" aria-expanded={open} onClick={() => setOpen(true)}>
<svg width="22" height="22" viewBox="0 0 24 24"><path d="M4 6h16M4 12h16M4 18h16" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/></svg>
</button>
  <AnimatePresence>
    {open && (
      <motion.div className="fixed inset-0 z-50 bg-black/40" onClick={() => setOpen(false)} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
        <motion.aside
          className="absolute right-0 top-0 h-full w-80 bg-white p-6 shadow-xl dark:bg-neutral-950"
          onClick={(e) => e.stopPropagation()}
          initial={{ x: 320 }} animate={{ x: 0 }} exit={{ x: 320 }}
          transition={{ type: "spring", stiffness: 300, damping: 30 }}
        >
          <div className="mb-4 flex items-center justify-between">
            <span className="text-lg font-semibold">Menu</span>
            <button className="btn btn-ghost" onClick={() => setOpen(false)} aria-label="Close menu">
              <svg width="22" height="22" viewBox="0 0 24 24"><path d="M6 6l12 12M18 6L6 18" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/></svg>
            </button>
          </div>

          <nav className="grid gap-2">
            {["Work", "Services", "Clients", "About", "Knowledge"].map(item => (
              <a key={item} href="#" className="rounded-md px-3 py-2 text-sm font-medium hover:bg-neutral-100 dark:hover:bg-neutral-800">{item}</a>
            ))}
            <a href="#" className="btn btn-primary mt-2">Contact</a>
          </nav>

          <div className="mt-6">
            <ThemeToggle theme={theme} setTheme={setTheme} />
          </div>
        </motion.aside>
      </motion.div>
    )}
  </AnimatePresence>
</>
);
}