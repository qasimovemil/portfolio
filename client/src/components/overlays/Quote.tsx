import { motion, useInView, type Variants } from "framer-motion";
import { useMemo, useRef } from "react";

type Props = {
  text?: string;
};

export default function Quote({
  text = "There's No Nobility In Playing Small. Be Different!",
}: Props) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.35 });

  const containerVariants: Variants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        when: "beforeChildren" as const,
        staggerChildren: 0.12,
      },
    },
  };

  const quoteVariants: Variants = {
    hidden: {
      opacity: 0,
      scale: 0.94,
      y: 30,
    },
    visible: {
      opacity: 1,
      scale: 1,
      y: 0,
      transition: {
        type: "spring" as const,
        stiffness: 90,
        damping: 18,
      },
    },
  };

  const wordVariants: Variants = {
    hidden: { opacity: 0, y: 14, scale: 0.98 },
    visible: {
      opacity: 1,
      y: 0,
      scale: 1,
      transition: {
        type: "spring" as const,
        stiffness: 120,
        damping: 16,
      },
    },
  };

  const words = useMemo(() => text.split(" "), [text]);

  // ✅ particle random-ları renderdə dəyişməsin
  const particles = useMemo(
    () =>
      Array.from({ length: 12 }).map(() => ({
        left: Math.random() * 100,
        top: Math.random() * 100,
        duration: 4 + Math.random() * 4,
        delay: Math.random() * 4,
        size: 1 + Math.random() * 1.5,
      })),
    []
  );

  return (
    <section className="relative py-32 overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-gray-950 via-black to-emerald-950/40" />

      {/* Blobs (will-change performansı artırır) */}
      <div className="absolute inset-0">
        <motion.div
          className="absolute top-1/3 left-1/4 w-80 h-80 bg-emerald-500/10 rounded-full blur-3xl"
          style={{ willChange: "transform, opacity" }}
          animate={{ scale: [1, 1.25, 1], opacity: [0.25, 0.6, 0.25], x: [0, 50, 0], y: [0, -35, 0] }}
          transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
        />
        <motion.div
          className="absolute bottom-1/3 right-1/4 w-96 h-96 bg-cyan-500/10 rounded-full blur-3xl"
          style={{ willChange: "transform, opacity" }}
          animate={{ scale: [1.15, 1, 1.15], opacity: [0.2, 0.55, 0.2], x: [0, -40, 0], y: [0, 25, 0] }}
          transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
        />
      </div>

      {/* Particles (sabit random) */}
      <div className="absolute inset-0 overflow-hidden">
        {particles.map((p, i) => (
          <motion.div
            key={i}
            className="absolute bg-emerald-400/35 rounded-full"
            style={{
              left: `${p.left}%`,
              top: `${p.top}%`,
              width: `${p.size}px`,
              height: `${p.size}px`,
              willChange: "transform, opacity",
            }}
            animate={{ y: [0, -140, 0], opacity: [0, 1, 0], scale: [0, 1.4, 0] }}
            transition={{ duration: p.duration, repeat: Infinity, delay: p.delay, ease: "easeInOut" }}
          />
        ))}
      </div>

      <div className="mx-auto max-w-[1200px] px-6 relative z-10">
        <motion.div
          ref={ref}
          variants={containerVariants}
          initial="hidden"
          animate={inView ? "visible" : "hidden"}
          className="relative mx-auto w-full max-w-6xl"
        >
          {/* Quote Container */}
          <motion.div
            variants={quoteVariants}
            className="relative group"
            whileHover={{ y: -6, scale: 1.01 }} // ✅ 3D-ni azaltdıq
            transition={{ type: "spring" as const, stiffness: 260, damping: 26 }}
          >
            {/* Glow layers (sayı az, daha yüngül) */}
            <motion.div
              className="absolute -inset-8 rounded-3xl bg-gradient-to-r from-emerald-500/20 to-cyan-500/20 blur-3xl opacity-60 group-hover:opacity-90 transition-opacity duration-700"
              style={{ willChange: "transform, opacity" }}
              animate={{ scale: [1, 1.06, 1] }}
              transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
            />

            {/* Main box */}
            <div className="relative backdrop-blur-xl bg-gradient-to-br from-white/10 to-white/5 rounded-3xl border-2 border-white/20 shadow-2xl overflow-hidden group-hover:border-emerald-400/60 transition-all duration-500">
              <div className="absolute inset-2 rounded-2xl border border-emerald-500/20 pointer-events-none group-hover:border-emerald-400/40 transition-colors duration-500" />

              {/* Content */}
              <div className="relative p-12 sm:p-16 md:p-20 text-center">
                <motion.div
                  className="font-press text-2xl sm:text-3xl md:text-4xl lg:text-5xl leading-tight text-white"
                  variants={containerVariants}
                >
                  {words.map((word, index) => (
                    <motion.span
                      key={`${word}-${index}`}
                      variants={wordVariants}
                      className="inline-block mr-3 bg-gradient-to-r from-white via-emerald-100 to-emerald-300 bg-clip-text text-transparent group-hover:from-emerald-200 group-hover:via-emerald-300 group-hover:to-cyan-300 transition-all duration-500"
                      whileHover={{ scale: 1.06, y: -3 }} // ✅ textShadow çıxarıldı
                      transition={{ type: "spring" as const, stiffness: 380, damping: 18 }}
                      style={{ willChange: "transform" }}
                    >
                      {word}
                    </motion.span>
                  ))}
                </motion.div>

                {/* Dots (qalır, amma yüngül) */}
                <motion.div
                  className="absolute top-8 left-8 w-3 h-3 bg-emerald-400/60 rounded-full"
                  animate={{ scale: [1, 1.4, 1], opacity: [0.6, 1, 0.6] }}
                  transition={{ duration: 2.2, repeat: Infinity }}
                />
                <motion.div
                  className="absolute top-8 right-8 w-3 h-3 bg-cyan-400/60 rounded-full"
                  animate={{ scale: [1.4, 1, 1.4], opacity: [1, 0.6, 1] }}
                  transition={{ duration: 2.2, repeat: Infinity }}
                />
                <motion.div
                  className="absolute bottom-8 left-8 w-3 h-3 bg-emerald-400/60 rounded-full"
                  animate={{ scale: [1, 1.4, 1], opacity: [0.6, 1, 0.6] }}
                  transition={{ duration: 2.2, repeat: Infinity, delay: 1 }}
                />
                <motion.div
                  className="absolute bottom-8 right-8 w-3 h-3 bg-cyan-400/60 rounded-full"
                  animate={{ scale: [1.4, 1, 1.4], opacity: [1, 0.6, 1] }}
                  transition={{ duration: 2.2, repeat: Infinity, delay: 1 }}
                />
              </div>
            </div>
          </motion.div>

          {/* Quote marks (səninki qalır, amma spring type literal) */}
          <motion.div
            className="absolute -top-8 left-8 md:left-12"
            initial={{ opacity: 0, scale: 0, rotate: -45 }}
            animate={{ opacity: inView ? 1 : 0, scale: inView ? 1 : 0, rotate: 0 }}
            transition={{ delay: 0.8, type: "spring" as const, stiffness: 200, damping: 18 }}
            whileHover={{ scale: 1.15, rotate: 5 }}
          >
            <div className="relative">
              <motion.div
                className="absolute inset-0 bg-emerald-400/40 rounded-full blur-lg"
                animate={{ scale: [1, 1.15, 1] }}
                transition={{ duration: 2, repeat: Infinity }}
              />
              <svg className="relative w-16 h-16 md:w-20 md:h-20 text-emerald-400 drop-shadow-lg" viewBox="0 0 64 64" fill="none">
                <motion.path
                  d="M28 44H12V20h16v24ZM52 44H36V20h16v24Z"
                  stroke="currentColor"
                  strokeWidth="3"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  initial={{ pathLength: 0 }}
                  animate={{ pathLength: 1 }}
                  transition={{ delay: 1, duration: 1.5 }}
                />
              </svg>
            </div>
          </motion.div>

          <motion.div
            className="absolute -bottom-8 right-8 md:right-12"
            initial={{ opacity: 0, scale: 0, rotate: 45 }}
            animate={{ opacity: inView ? 1 : 0, scale: inView ? 1 : 0, rotate: 180 }}
            transition={{ delay: 1, type: "spring" as const, stiffness: 200, damping: 18 }}
            whileHover={{ scale: 1.15, rotate: 175 }}
          >
            <div className="relative">
              <motion.div
                className="absolute inset-0 bg-cyan-400/40 rounded-full blur-lg"
                animate={{ scale: [1.15, 1, 1.15] }}
                transition={{ duration: 2, repeat: Infinity }}
              />
              <svg className="relative w-16 h-16 md:w-20 md:h-20 text-cyan-400 drop-shadow-lg" viewBox="0 0 64 64" fill="none">
                <motion.path
                  d="M28 44H12V20h16v24ZM52 44H36V20h16v24Z"
                  stroke="currentColor"
                  strokeWidth="3"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  initial={{ pathLength: 0 }}
                  animate={{ pathLength: 1 }}
                  transition={{ delay: 1.2, duration: 1.5 }}
                />
              </svg>
            </div>
          </motion.div>

          {/* Corners */}
          <motion.div
            className="absolute top-4 left-4 w-8 h-8 border-l-2 border-t-2 border-emerald-400/50 rounded-tl-lg"
            initial={{ opacity: 0, scale: 0 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 1.5, type: "spring" as const, stiffness: 200, damping: 20 }}
          />
          <motion.div
            className="absolute top-4 right-4 w-8 h-8 border-r-2 border-t-2 border-emerald-400/50 rounded-tr-lg"
            initial={{ opacity: 0, scale: 0 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 1.6, type: "spring" as const, stiffness: 200, damping: 20 }}
          />
          <motion.div
            className="absolute bottom-4 left-4 w-8 h-8 border-l-2 border-b-2 border-cyan-400/50 rounded-bl-lg"
            initial={{ opacity: 0, scale: 0 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 1.7, type: "spring" as const, stiffness: 200, damping: 20 }}
          />
          <motion.div
            className="absolute bottom-4 right-4 w-8 h-8 border-r-2 border-b-2 border-cyan-400/50 rounded-br-lg"
            initial={{ opacity: 0, scale: 0 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 1.8, type: "spring" as const, stiffness: 200, damping: 20 }}
          />
        </motion.div>
      </div>
    </section>
  );
}
