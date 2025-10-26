"use client";

import { motion, useScroll, useTransform, useReducedMotion } from "framer-motion";
import clsx from "clsx";

const layers = [
  { color: "from-indigoAccent/40 to-slate-900/0", blur: "blur-3xl", scale: 1.1, speed: -120 },
  { color: "from-secondaryAccent/30 to-amber-500/0", blur: "blur-2xl", scale: 1.4, speed: -80 },
  { color: "from-cyan-400/20 to-indigoAccent/0", blur: "blur-xl", scale: 1.2, speed: -40 },
];

export default function ParallaxScene() {
  const { scrollYProgress } = useScroll();
  const prefersReducedMotion = useReducedMotion();
  const y0 = useTransform(scrollYProgress, [0, 1], [0, layers[0].speed], { clamp: false });
  const y1 = useTransform(scrollYProgress, [0, 1], [0, layers[1].speed], { clamp: false });
  const y2 = useTransform(scrollYProgress, [0, 1], [0, layers[2].speed], { clamp: false });
  const transforms = [y0, y1, y2];

  return (
    <div className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
      {layers.map((layer, index) => (
        <motion.div
          key={index}
          aria-hidden
          className={clsx(
            "parallax-layer absolute left-1/2 top-0 aspect-square w-[70vw] -translate-x-1/2 rounded-full",
            "bg-gradient-to-br opacity-70",
            layer.color,
            layer.blur,
          )}
          style={{
            y: prefersReducedMotion ? 0 : transforms[index],
            scale: layer.scale,
            filter: "blur(120px)",
          }}
        />
      ))}

      <motion.div
        aria-hidden
        className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(148,163,255,0.12),transparent_55%)]"
        style={{ opacity: prefersReducedMotion ? 0.4 : 0.7 }}
      />

      <div className="absolute inset-0 bg-[url('data:image/svg+xml,%3Csvg width=\'100\' height=\'100\' viewBox=\'0 0 100 100\' fill=\'none\' xmlns=\'http://www.w3.org/2000/svg\'%3E%3Cpath d=\'M0 0h100v100H0z\' fill=\'%23080C1C\'/%3E%3Cpath d=\'M100 0h-1v100h1zM0 100V99h100v1z\' fill=\'%2311223C\' fill-opacity=\'0.3\'/%3E%3C/svg%3E')] opacity-40" />
    </div>
  );
}
