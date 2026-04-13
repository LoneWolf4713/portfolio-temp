import React from 'react';
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';

export default function TiltCard() {
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const mouseXSpring = useSpring(x);
  const mouseYSpring = useSpring(y);

  // Subtle rotation: 15 degrees max
  const rotateX = useTransform(mouseYSpring, [-0.5, 0.5], ["15deg", "-15deg"]);
  const rotateY = useTransform(mouseXSpring, [-0.5, 0.5], ["-15deg", "15deg"]);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const width = rect.width;
    const height = rect.height;
    const mouseX = e.clientX - rect.left;
    const mouseY = e.clientY - rect.top;

    const xPct = mouseX / width - 0.5;
    const yPct = mouseY / height - 0.5;

    x.set(xPct);
    y.set(yPct);
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <motion.div
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{
        rotateX,
        rotateY,
        transformStyle: "preserve-3d",
      }}
      className="relative h-[450px] w-full max-w-[400px] rounded-3xl bg-brand-black p-8 shadow-2xl border border-brand-white/10"
    >
      <div
        style={{
          transform: "translateZ(50px)",
          transformStyle: "preserve-3d",
        }}
        className="flex flex-col h-full justify-between font-mono"
      >
        <div className="space-y-4">
          <div className="flex gap-2">
            <div className="w-3 h-3 rounded-full bg-brand-blue animate-pulse" />
            <div className="w-3 h-3 rounded-full bg-brand-orange animate-pulse delay-75" />
            <div className="w-3 h-3 rounded-full bg-brand-white/20" />
          </div>
          <div className="space-y-6 pt-4">
            <p className="text-brand-orange text-xs">{"// ROW-LEVEL LOCK ACQUIRED"}</p>
            <div className="text-brand-white/80 text-sm space-y-1">
              <p>{"{"}</p>
              <p className="pl-4">
                <span className="text-brand-blue">"transaction_id"</span>: <span className="text-brand-orange">"tx_9982a"</span>,
              </p>
              <p className="pl-4">
                <span className="text-brand-blue">"status"</span>: <span className="text-brand-orange">"ATOMIC_SAFE"</span>,
              </p>
              <p className="pl-4">
                <span className="text-brand-blue">"ledger_integrity"</span>: <span className="text-brand-orange">"VERIFIED"</span>
              </p>
              <p>{"}"}</p>
            </div>
            <div className="flex items-center gap-2 pt-2">
              <div className="w-2 h-2 rounded-full bg-brand-blue animate-ping" />
              <p className="text-[10px] text-brand-blue uppercase tracking-widest">Awaiting Intent...</p>
            </div>
          </div>
        </div>
        
        <div className="pt-8 border-t border-brand-white/5">
          <p className="text-[10px] text-brand-white/30 uppercase tracking-[0.2em]">
            Atomic Transaction Engine
          </p>
          <p className="text-xs text-brand-white/50 mt-2">
            Status: <span className="text-brand-orange">LOCKED</span>
          </p>
        </div>
      </div>
    </motion.div>
  );
}
