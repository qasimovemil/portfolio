// Showroom.tsx
import React, { useMemo, useState, useEffect } from "react";
import { motion, AnimatePresence, type Variants } from "framer-motion";

type Slide = {
  id: string;
  title: string;
  image: string;
  desc: string;
  stack: string[];
  liveUrl?: string;
  githubUrl?: string;
  featured?: boolean;
};

const slides: Slide[] = [
{
  id: "Talksy",
  title: "Talksy",
  image: "https://res.cloudinary.com/doukhu0st/image/upload/v1769413693/talksy-showcase_nbitdj.png",
  desc: "A real-time chat application with private and group messaging, online/offline presence, typing indicators, and message delivery/read status. Built for fast, secure, and responsive communication across devices.",
  stack: ["React", "TypeScript", "Node.js", "Express", "Socket.io", "MongoDB", "JWT"],
  liveUrl: "https://talksy-chat-app-two.vercel.app/auth/login",
  githubUrl: "https://github.com/fidanabdllyva/talksy-chat-app",
  featured: true,
},
  // {
  //   id: "ecommerce",
  //   title: "E-Commerce Platform",
  //   image: "https://via.placeholder.com/800x600/1a1a1a/10b981?text=E-Commerce",
  //   desc: "Modern e-commerce solution with advanced features, real-time inventory management, and seamless payment integration.",
  //   stack: ["Next.js", "TypeScript", "Stripe", "Prisma"],
  //   liveUrl: "https://example.com",
  //   githubUrl: "https://github.com/username/ecommerce",
  // },
  // {
  //   id: "dashboard",
  //   title: "Analytics Dashboard",
  //   image: "https://via.placeholder.com/800x600/1a1a1a/10b981?text=Dashboard",
  //   desc: "Comprehensive analytics dashboard with real-time data visualization, custom reports, and interactive charts.",
  //   stack: ["React", "D3.js", "Express", "PostgreSQL"],
  //   liveUrl: "https://example.com",
  //   githubUrl: "https://github.com/username/dashboard",
  // },
];

const springSoft = { type: "spring" as const, stiffness: 60, damping: 20 };

/* ====== Variants (typed) ====== */
const containerV: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      when: "beforeChildren" as const,
      staggerChildren: 0.12,
    },
  },
};

const titleV: Variants = {
  hidden: { opacity: 0, y: -24, scale: 0.96 },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { ...springSoft },
  },
};

const cardV: Variants = {
  hidden: { opacity: 0, y: 30, scale: 0.97 },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { ...springSoft },
  },
};

const controlsV: Variants = {
  hidden: { opacity: 0, y: 14 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { ...springSoft, delay: 0.15 },
  },
};

export default function ProjectsShowroom() {
  const [index, setIndex] = useState(0);
  const [dir, setDir] = useState<1 | -1>(1);

  const clamp = (n: number) => (n + slides.length) % slides.length;

  const next = () => {
    setDir(1);
    setIndex((i) => clamp(i + 1));
  };
  const prev = () => {
    setDir(-1);
    setIndex((i) => clamp(i - 1));
  };

  const bg = useMemo(() => slides[index]?.image, [index]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "ArrowRight") next();
      if (e.key === "ArrowLeft") prev();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [index]);

  // Auto-slide (daha yüngül, stabillik)
  useEffect(() => {
    const id = window.setInterval(() => {
      next();
    }, 8000);
    return () => window.clearInterval(id);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const slide = slides[index];

  return (
    <section className="relative min-h-screen py-16 md:py-24 overflow-hidden">
      {/* Background image (AnimatePresence qalır, amma yüngülləşdirilib) */}
      <AnimatePresence mode="wait">
        <motion.div
          key={bg}
          className="absolute inset-0 bg-center bg-cover"
          style={{
            backgroundImage: `url(${bg})`,
            willChange: "transform, opacity",
            transform: "translateZ(0)",
          }}
          initial={{ opacity: 0, scale: 1.03 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          aria-hidden
        />
      </AnimatePresence>

      {/* Blur layer (çox ağırdırsa blur-[20px] -> blur-[12px] elə) */}
      <div
        className="absolute inset-0 scale-[1.1] blur-[12px] saturate-[1.15] opacity-55"
        style={{
          backgroundImage: `url(${bg})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
          willChange: "transform, opacity",
          transform: "translateZ(0)",
        }}
        aria-hidden
      />

      {/* Color overlays */}
      <div className="absolute inset-0 bg-gradient-to-br from-black/70 via-black/50 to-emerald-950/80" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(0,0,0,0)_0%,rgba(0,0,0,.3)_40%,rgba(0,0,0,.8)_100%)]" />

      {/* Floating blobs (qalır, amma will-change var) */}
      <div className="absolute inset-0 overflow-hidden">
        <motion.div
          className="absolute top-20 left-10 w-64 h-64 bg-emerald-500/10 rounded-full blur-3xl"
          style={{ willChange: "transform, opacity" }}
          animate={{ x: [0, 80, 0], y: [0, 40, 0], scale: [1, 1.15, 1] }}
          transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
        />
        <motion.div
          className="absolute bottom-20 right-10 w-96 h-96 bg-cyan-500/10 rounded-full blur-3xl"
          style={{ willChange: "transform, opacity" }}
          animate={{ x: [0, -60, 0], y: [0, -25, 0], scale: [1.15, 1, 1.15] }}
          transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
        />
      </div>

      {/* Main Content */}
      <motion.div
        className="relative z-10 max-w-[1200px] mx-auto px-6"
        variants={containerV}
        initial="hidden"
        animate="visible"
      >
        {/* Title */}
        <motion.div className="text-center mb-12 md:mb-16" variants={titleV}>
          <motion.div
            className="inline-flex items-center gap-4 mb-8"
            initial={{ opacity: 0, y: -16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <div className="w-16 h-px bg-gradient-to-r from-transparent to-emerald-400" />
            <motion.span
              className="relative px-8 py-3 rounded-full border border-emerald-500/60 bg-emerald-500/20 text-emerald-300 text-sm uppercase tracking-[.3em] font-bold backdrop-blur-xl"
              animate={{
                boxShadow: [
                  "0 0 18px rgba(16,185,129,0.25)",
                  "0 0 32px rgba(16,185,129,0.5)",
                  "0 0 18px rgba(16,185,129,0.25)",
                ],
              }}
              transition={{ duration: 2.2, repeat: Infinity }}
            >
              <span className="relative z-10">Featured Projects</span>
              <div className="absolute inset-0 rounded-full bg-gradient-to-r from-emerald-500/20 to-cyan-500/20 blur-sm" />
            </motion.span>
            <div className="w-16 h-px bg-gradient-to-l from-transparent to-emerald-400" />
          </motion.div>

          <motion.h2
            className="text-5xl md:text-7xl font-bold bg-gradient-to-r from-white via-emerald-100 to-emerald-300 bg-clip-text text-transparent mb-4"
            initial={{ opacity: 0, y: 22 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.15 }}
          >
            My Work Showcase
          </motion.h2>

          <motion.p
            className="text-gray-300 text-lg md:text-xl max-w-3xl mx-auto leading-relaxed"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.25 }}
          >
            Explore my latest projects and creative solutions
          </motion.p>
        </motion.div>

        {/* Card */}
        <AnimatePresence mode="wait">
          <motion.div
            key={slide.id}
            className="mx-auto w-full max-w-5xl"
            initial={{ opacity: 0, y: 26, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -18, scale: 0.98 }}
            transition={{ ...springSoft }}
            variants={cardV}
          >
            <div className="relative group">
              {/* Glow (yüngül) */}
              <motion.div
                className="absolute -inset-4 rounded-3xl bg-gradient-to-r from-emerald-500/20 to-cyan-500/20 blur-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-700"
                style={{ willChange: "transform, opacity" }}
                animate={{ scale: [1, 1.03, 1] }}
                transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
              />

              <div className="relative backdrop-blur-lg bg-white/10 rounded-3xl border border-white/20 shadow-2xl overflow-hidden group-hover:border-emerald-400/50 transition-all duration-500">
                {slide.featured && (
                  <motion.div
                    className="absolute top-6 left-6 z-20 px-4 py-2 rounded-full bg-gradient-to-r from-emerald-500 to-cyan-500 text-black text-sm font-bold shadow-lg"
                    initial={{ scale: 0, rotate: -180 }}
                    animate={{ scale: 1, rotate: 0 }}
                    transition={{ delay: 0.35, type: "spring" as const, stiffness: 200, damping: 18 }}
                  >
                    ⭐ Featured
                  </motion.div>
                )}

                {/* Image */}
                <div className="relative overflow-hidden rounded-t-3xl">
                  <motion.img
                    src={slide.image}
                    alt={slide.title}
                    className="w-full h-[280px] md:h-[480px] object-cover"
                    draggable={false}
                    loading="lazy"
                    decoding="async"
                    style={{ willChange: "transform" }}
                    whileHover={{ scale: 1.03 }}
                    transition={{ duration: 0.6, ease: "easeOut" }}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />

                  {/* Dots */}
                  <div className="absolute top-6 right-6 flex gap-2">
                    {slides.map((_, i) => (
                      <motion.button
                        key={i}
                        onClick={() => setIndex(i)}
                        className={`w-3 h-3 rounded-full transition-all duration-300 ${
                          i === index
                            ? "bg-emerald-400 shadow-lg shadow-emerald-400/50"
                            : "bg-white/40 hover:bg-white/60"
                        }`}
                        whileHover={{ scale: 1.15 }}
                        whileTap={{ scale: 0.92 }}
                      />
                    ))}
                  </div>
                </div>

                {/* Content */}
                <div className="p-8 md:p-10">
                  <motion.h3
                    className="text-3xl md:text-4xl font-bold text-white mb-4 group-hover:text-emerald-300 transition-colors duration-300"
                    initial={{ opacity: 0, x: -14 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.12 }}
                  >
                    {slide.title}
                  </motion.h3>

                  <motion.p
                    className="text-gray-300 text-lg leading-relaxed mb-6"
                    initial={{ opacity: 0, y: 14 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.18 }}
                  >
                    {slide.desc}
                  </motion.p>

                  {/* Stack */}
                  <motion.div
                    className="flex flex-wrap gap-3 mb-8"
                    initial={{ opacity: 0, y: 14 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.22 }}
                  >
                    {slide.stack.map((tech, i) => (
                      <motion.span
                        key={tech}
                        className="px-4 py-2 rounded-full bg-emerald-500/20 border border-emerald-500/40 text-emerald-300 text-sm font-medium backdrop-blur-sm hover:bg-emerald-500/30 transition-colors duration-300"
                        initial={{ opacity: 0, scale: 0.95 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ delay: 0.28 + i * 0.06 }}
                        whileHover={{ scale: 1.04 }}
                      >
                        {tech}
                      </motion.span>
                    ))}
                  </motion.div>

                  {/* Buttons */}
                  <motion.div
                    className="flex gap-4 flex-wrap"
                    initial={{ opacity: 0, y: 14 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.3 }}
                  >
                    {slide.liveUrl && (
                      <motion.a
                        href={slide.liveUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="group/btn px-6 py-3 rounded-xl bg-gradient-to-r from-emerald-500 to-cyan-500 text-black font-bold hover:from-emerald-400 hover:to-cyan-400 transition-all duration-300 shadow-lg hover:shadow-emerald-500/50 flex items-center gap-2"
                        whileHover={{ scale: 1.04, y: -2 }}
                        whileTap={{ scale: 0.96 }}
                      >
                        <span>Live Demo</span>
                        <span className="group-hover/btn:translate-x-1 transition-transform duration-300">→</span>
                      </motion.a>
                    )}

                    {slide.githubUrl && (
                      <motion.a
                        href={slide.githubUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="px-6 py-3 rounded-xl border border-white/30 text-white hover:border-emerald-400 hover:text-emerald-300 transition-all duration-300 backdrop-blur-sm flex items-center gap-2"
                        whileHover={{ scale: 1.04, y: -2 }}
                        whileTap={{ scale: 0.96 }}
                      >
                        <span>GitHub</span>
                        <span>⚡</span>
                      </motion.a>
                    )}
                  </motion.div>
                </div>
              </div>
            </div>
          </motion.div>
        </AnimatePresence>

        {/* Controls */}
        <motion.div className="mt-12 flex items-center justify-center gap-6" variants={controlsV}>
          <motion.button
            onClick={prev}
            className="group relative p-4 rounded-full border border-emerald-500/50 bg-black/30 backdrop-blur-sm hover:border-emerald-400 hover:bg-emerald-500/20 transition-all duration-300"
            whileHover={{ scale: 1.08 }}
            whileTap={{ scale: 0.92 }}
          >
            <motion.span
              className="text-2xl text-emerald-300 group-hover:text-white transition-colors duration-300"
              animate={{ x: [-1, 1, -1] }}
              transition={{ duration: 2, repeat: Infinity }}
            >
              ←
            </motion.span>
          </motion.button>

          <div className="flex items-center gap-2">
            <span className="text-emerald-300 text-sm font-mono">{String(index + 1).padStart(2, "0")}</span>
            <div className="w-16 h-1 bg-white/20 rounded-full overflow-hidden">
              <motion.div
                className="h-full bg-gradient-to-r from-emerald-400 to-cyan-400 rounded-full"
                initial={false}
                animate={{ width: `${((index + 1) / slides.length) * 100}%` }}
                transition={{ duration: 0.45 }}
              />
            </div>
            <span className="text-gray-400 text-sm font-mono">{String(slides.length).padStart(2, "0")}</span>
          </div>

          <motion.button
            onClick={next}
            className="group relative p-4 rounded-full border border-emerald-500/50 bg-black/30 backdrop-blur-sm hover:border-emerald-400 hover:bg-emerald-500/20 transition-all duration-300"
            whileHover={{ scale: 1.08 }}
            whileTap={{ scale: 0.92 }}
          >
            <motion.span
              className="text-2xl text-emerald-300 group-hover:text-white transition-colors duration-300"
              animate={{ x: [1, -1, 1] }}
              transition={{ duration: 2, repeat: Infinity }}
            >
              →
            </motion.span>
          </motion.button>
        </motion.div>

        {/* CTA */}
        <motion.div className="mt-16 text-center" variants={controlsV}>
          <motion.a
            href="#contact"
            className="group relative inline-flex items-center gap-4 px-10 py-5 rounded-2xl bg-gradient-to-r from-emerald-500 to-cyan-500 text-black text-xl font-bold overflow-hidden"
            whileHover={{ scale: 1.04, y: -3 }}
            whileTap={{ scale: 0.96 }}
          >
            <motion.div className="absolute inset-0 bg-gradient-to-r from-emerald-400 to-cyan-400 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
            <span className="relative z-10">View All Projects</span>
            <span className="relative z-10 text-2xl group-hover:translate-x-2 transition-transform duration-300">✨</span>
          </motion.a>
        </motion.div>
      </motion.div>
    </section>
  );
}
