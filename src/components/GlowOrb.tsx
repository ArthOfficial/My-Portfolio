import { useEffect, useRef } from "react";
import { motion, useMotionValue, useSpring, useScroll, useTransform } from "framer-motion";

/* ════════════════════════════════════════════════════════════
   AMBIENT GLOW ORB
   A large, soft gradient orb that floats in the background,
   reacts to mouse movement, and shifts with scroll position.
   ════════════════════════════════════════════════════════════ */

export function GlowOrb() {
  const mouseX = useMotionValue(typeof window !== "undefined" ? window.innerWidth / 2 : 500);
  const mouseY = useMotionValue(typeof window !== "undefined" ? window.innerHeight / 2 : 400);

  const springX = useSpring(mouseX, { damping: 40, stiffness: 90 });
  const springY = useSpring(mouseY, { damping: 40, stiffness: 90 });

  const { scrollYProgress } = useScroll();
  const orbScale = useTransform(scrollYProgress, [0, 0.5, 1], [1, 1.3, 0.8]);
  const orbOpacity = useTransform(scrollYProgress, [0, 0.3, 0.7, 1], [0.25, 0.35, 0.2, 0.15]);

  const rafRef = useRef<number>(0);

  useEffect(() => {
    const handleMove = (e: MouseEvent) => {
      // Offset so the orb center follows smoothly behind cursor
      mouseX.set(e.clientX);
      mouseY.set(e.clientY);
    };

    window.addEventListener("mousemove", handleMove, { passive: true });
    return () => {
      window.removeEventListener("mousemove", handleMove);
      cancelAnimationFrame(rafRef.current);
    };
  }, [mouseX, mouseY]);

  return (
    <div className="pointer-events-none fixed inset-0 z-0 overflow-hidden">
      {/* Primary orb — follows mouse */}
      <motion.div
        className="absolute h-[600px] w-[600px] rounded-full"
        style={{
          x: springX,
          y: springY,
          translateX: "-50%",
          translateY: "-50%",
          scale: orbScale,
          opacity: orbOpacity,
          background:
            "radial-gradient(circle, rgba(6,182,212,0.2) 0%, rgba(6,182,212,0.08) 40%, rgba(6,182,212,0) 70%)",
          filter: "blur(60px)",
        }}
      />

      {/* Secondary orb — offset, slower */}
      <motion.div
        className="absolute h-[400px] w-[400px] rounded-full"
        style={{
          x: useSpring(useTransform(mouseX, (v) => v * 0.6 + 200), { damping: 50, stiffness: 60 }),
          y: useSpring(useTransform(mouseY, (v) => v * 0.4 + 100), { damping: 50, stiffness: 60 }),
          translateX: "-50%",
          translateY: "-50%",
          opacity: 0.15,
          background:
            "radial-gradient(circle, rgba(139,92,246,0.15) 0%, rgba(139,92,246,0.05) 40%, transparent 70%)",
          filter: "blur(80px)",
        }}
      />

      {/* Tertiary orb — ambient float */}
      <motion.div
        className="absolute right-[10%] bottom-[20%] h-[350px] w-[350px] rounded-full"
        animate={{
          x: [0, 40, -20, 0],
          y: [0, -30, 20, 0],
        }}
        transition={{
          duration: 12,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        style={{
          opacity: 0.12,
          background:
            "radial-gradient(circle, rgba(6,182,212,0.18) 0%, rgba(34,211,238,0.06) 50%, transparent 70%)",
          filter: "blur(70px)",
        }}
      />
    </div>
  );
}
