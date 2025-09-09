"use client";
import React, { useRef } from "react";

function useTilt() {
  const ref = useRef<HTMLDivElement | null>(null);
  const onMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const midX = rect.width / 2;
    const midY = rect.height / 2;
    const rotateX = ((y - midY) / midY) * -6;
    const rotateY = ((x - midX) / midX) * 6;
    el.style.transform = `perspective(900px) rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;
  };
  const onMouseLeave = () => {
    const el = ref.current;
    if (!el) return;
    el.style.transform = `perspective(900px) rotateX(0deg) rotateY(0deg)`;
  };
  return { ref, onMouseMove, onMouseLeave };
}

export default function Card3D({ children, className = "" }: { children: React.ReactNode, className?: string }) {
  const { ref, onMouseMove, onMouseLeave } = useTilt();
  return (
    <div
      ref={ref}
      onMouseMove={onMouseMove}
      onMouseLeave={onMouseLeave}
      className={`group relative rounded-2xl bg-gradient-to-b from-zinc-900 to-black p-[1px] shadow-[0_10px_40px_rgba(0,0,0,0.6)] transition-transform duration-200 ${className}`}
      style={{ transformStyle: "preserve-3d" }}
    >
      <div className="rounded-2xl bg-zinc-950 p-6">
        <div
          className="pointer-events-none absolute inset-0 rounded-2xl opacity-0 transition-opacity duration-200 group-hover:opacity-100"
          style={{ background: "radial-gradient(600px circle at var(--x,50%) var(--y,50%), rgba(255,255,255,0.08), transparent 40%)" }}
        />
        {children}
      </div>
    </div>
  );
}
