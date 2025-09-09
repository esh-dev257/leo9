import React, { useEffect, useRef } from "react";
/* Lightweight particle network using Canvas */
export default function ParticlesNetwork({ dark = false }) {
const wrapRef = useRef(null);
const canvasRef = useRef(null);

useEffect(() => {
const wrap = wrapRef.current;
const canvas = canvasRef.current;
const ctx = canvas.getContext("2d");
let raf = 0;
let particles = [];
let mouse = { x: null, y: null, active: false };
let running = true;

const colorsLight = ["#ff5a5f", "#7c3aed", "#111827", "#60a5fa"];
const colorsDark = ["#ff6b6f", "#a78bfa", "#e5e7eb", "#93c5fd"];
const dotColors = dark ? colorsDark : colorsLight;

function sizeCanvas() {
  const { width, height } = wrap.getBoundingClientRect();
  const ratio = window.devicePixelRatio || 1;
  canvas.width = Math.max(1, Math.floor(width * ratio));
  canvas.height = Math.max(1, Math.floor(height * ratio));
  canvas.style.width = width + "px";
  canvas.style.height = height + "px";
  ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
  initParticles(width, height);
}

function initParticles(width, height) {
  const count = Math.min(160, Math.max(40, Math.floor((width * height) / 9000)));
  particles = new Array(count).fill(0).map(() => ({
    x: Math.random() * width,
    y: Math.random() * height,
    vx: (Math.random() - 0.5) * 0.6,
    vy: (Math.random() - 0.5) * 0.6,
    r: 2 + Math.random() * 1.3,
    color: dotColors[Math.floor(Math.random() * dotColors.length)],
  }));
}

function render() {
  if (!running) return;
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  ctx.save();

  // draw links (dotted)
  for (let i = 0; i < particles.length; i++) {
    const p = particles[i];
    p.x += p.vx; p.y += p.vy;

    const maxX = canvas.width / (window.devicePixelRatio || 1);
    const maxY = canvas.height / (window.devicePixelRatio || 1);
    if (p.x <= 0 || p.x >= maxX) p.vx *= -1;
    if (p.y <= 0 || p.y >= maxY) p.vy *= -1;

    for (let j = i + 1; j < particles.length; j++) {
      const q = particles[j];
      const dx = p.x - q.x, dy = p.y - q.y;
      const dist = Math.hypot(dx, dy);
      if (dist < 90) {
        const alpha = (1 - dist / 90) * 0.8;
        const c = dark ? `rgba(180,180,180,${alpha})` : `rgba(110,110,110,${alpha})`;
        ctx.setLineDash([2, 3]);
        ctx.strokeStyle = c;
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.moveTo(p.x, p.y);
        ctx.lineTo(q.x, q.y);
        ctx.stroke();
      }
    }
  }

  // hover grab
  if (mouse.active) {
    for (const p of particles) {
      const dxm = p.x - mouse.x, dym = p.y - mouse.y;
      const d = Math.hypot(dxm, dym);
      if (d < 120) {
        const alpha = (1 - d / 120) * 0.9;
        ctx.setLineDash([]);
        ctx.strokeStyle = dark ? `rgba(220,220,220,${alpha})` : `rgba(90,90,90,${alpha})`;
        ctx.beginPath();
        ctx.moveTo(p.x, p.y);
        ctx.lineTo(mouse.x, mouse.y);
        ctx.stroke();
        p.vx -= dxm * 0.00005;
        p.vy -= dym * 0.00005;
      }
    }
  }

  // dots
  for (const p of particles) {
    ctx.beginPath();
    ctx.fillStyle = p.color;
    ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.restore();
  raf = requestAnimationFrame(render);
}

sizeCanvas();
render();
const ro = new ResizeObserver(sizeCanvas);
ro.observe(wrap);

function onMove(e) {
  const rect = canvas.getBoundingClientRect();
  mouse.x = e.clientX - rect.left;
  mouse.y = e.clientY - rect.top;
  mouse.active = true;
}
function onLeave() { mouse.active = false; }

canvas.addEventListener("mousemove", onMove);
canvas.addEventListener("mouseleave", onLeave);

return () => {
  cancelAnimationFrame(raf);
  ro.disconnect();
  canvas.removeEventListener("mousemove", onMove);
  canvas.removeEventListener("mouseleave", onLeave);
};
}, [dark]);

return (
<div ref={wrapRef} className="absolute inset-0">
<canvas ref={canvasRef} className="absolute inset-0" />
</div>
);
}