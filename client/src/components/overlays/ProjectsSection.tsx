// Showroom.tsx
import React, { useMemo, useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";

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
    id: "natour",
    title: "Natour Adventure",
    image: "https://ik.imagekit.io/onyedika/slide/natour_QGZwpr7Ta.png?ik-sdk-version=javascript-1.4.3&updatedAt=1651255256510",
    desc: "A platform that helps you discover the most intriguing locations for your vacations. Book hotels and spas at cheaper rates with an immersive user experience.",
    stack: ["React", "CSS3", "Node.js", "MongoDB"],
    liveUrl: "https://natours-neon.vercel.app/",
    githubUrl: "https://github.com/username/natour",
    featured: true,
  },
  {
    id: "ecommerce",
    title: "E-Commerce Platform",
    image: "https://via.placeholder.com/800x600/1a1a1a/10b981?text=E-Commerce",
    desc: "Modern e-commerce solution with advanced features, real-time inventory management, and seamless payment integration.",
    stack: ["Next.js", "TypeScript", "Stripe", "Prisma"],
    liveUrl: "https://example.com",
    githubUrl: "https://github.com/username/ecommerce",
  },
  {
    id: "dashboard",
    title: "Analytics Dashboard",
    image: "https://via.placeholder.com/800x600/1a1a1a/10b981?text=Dashboard",
    desc: "Comprehensive analytics dashboard with real-time data visualization, custom reports, and interactive charts.",
    stack: ["React", "D3.js", "Express", "PostgreSQL"],
    liveUrl: "https://example.com",
    githubUrl: "https://github.com/username/dashboard",
  },
];

const springSoft = { type: "spring", stiffness: 60, damping: 20 } as const;

/* ====== Advanced Animation Variants ====== */
const containerV = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { 
      when: "beforeChildren", 
      staggerChildren: 0.15,
      duration: 0.8
    }
  }
};

const titleV = {
  hidden: { opacity: 0, y: -30, scale: 0.9 },
  visible: { 
    opacity: 1, 
    y: 0, 
    scale: 1,
    transition: { ...springSoft, duration: 0.8 }
  }
};

const cardV = {
  hidden: { opacity: 0, y: 40, scale: 0.95, rotateX: 15 },
  visible: { 
    opacity: 1, 
    y: 0, 
    scale: 1, 
    rotateX: 0,
    transition: { ...springSoft, duration: 0.9 }
  }
};

const controlsV = {
  hidden: { opacity: 0, y: 20 },
  visible: { 
    opacity: 1, 
    y: 0, 
    transition: { ...springSoft, delay: 0.3 }
  }
};

export default function ProjectsShowroom() {
  const [index, setIndex] = useState(0);
  const [dir, setDir] = useState<1 | -1>(1);
  const bg = useMemo(() => slides[index]?.image, [index]);

  const clamp = (n: number) => (n + slides.length) % slides.length;
  const next = () => { setDir(1); setIndex(i => clamp(i + 1)); };
  const prev = () => { setDir(-1); setIndex(i => clamp(i - 1)); };

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "ArrowRight") next();
      if (e.key === "ArrowLeft") prev();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  // Auto-slide
  useEffect(() => {
    const interval = setInterval(() => {
      next();
    }, 8000);
    return () => clearInterval(interval);
  }, []);

  return (
    <section className="relative min-h-screen py-16 md:py-24 overflow-hidden">
      {/* Enhanced Background with Parallax */}
      <AnimatePresence mode="wait">
        <motion.div
          key={bg}
          className="absolute inset-0 bg-center bg-cover"
          style={{ backgroundImage: `url(${bg})` }}
          initial={{ opacity: 0, scale: 1.1 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 1.05 }}
          transition={{ duration: 1.2, ease: "easeOut" }}
          aria-hidden
        />
      </AnimatePresence>
      
      {/* Layered Background Effects */}
      <div
        className="absolute inset-0 scale-[1.2] blur-[20px] saturate-[1.3] opacity-60"
        style={{ backgroundImage: `url(${bg})`, backgroundSize: "cover", backgroundPosition: "center" }}
      />
      <div className="absolute inset-0 bg-gradient-to-br from-black/70 via-black/50 to-emerald-950/80" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(0,0,0,0)_0%,rgba(0,0,0,.3)_40%,rgba(0,0,0,.8)_100%)]" />

      {/* Floating Elements */}
      <div className="absolute inset-0 overflow-hidden">
        <motion.div
          className="absolute top-20 left-10 w-64 h-64 bg-emerald-500/10 rounded-full blur-3xl"
          animate={{
            x: [0, 100, 0],
            y: [0, 50, 0],
            scale: [1, 1.2, 1],
          }}
          transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
        />
        <motion.div
          className="absolute bottom-20 right-10 w-96 h-96 bg-cyan-500/10 rounded-full blur-3xl"
          animate={{
            x: [0, -80, 0],
            y: [0, -30, 0],
            scale: [1.2, 1, 1.2],
          }}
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
        {/* Enhanced Title Section */}
        <motion.div className="text-center mb-16" variants={titleV}>
          <motion.div
            className="inline-flex items-center gap-4 mb-8"
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <div className="w-16 h-px bg-gradient-to-r from-transparent to-emerald-400" />
            <motion.span
              className="relative px-8 py-3 rounded-full border border-emerald-500/60 bg-emerald-500/20 text-emerald-300 text-sm uppercase tracking-[.3em] font-bold backdrop-blur-xl"
              animate={{
                boxShadow: [
                  "0 0 20px rgba(16,185,129,0.3)",
                  "0 0 40px rgba(16,185,129,0.6)",
                  "0 0 20px rgba(16,185,129,0.3)"
                ]
              }}
              transition={{ duration: 2, repeat: Infinity }}
            >
              <span className="relative z-10">Featured Projects</span>
              <div className="absolute inset-0 rounded-full bg-gradient-to-r from-emerald-500/20 to-cyan-500/20 blur-sm" />
            </motion.span>
            <div className="w-16 h-px bg-gradient-to-l from-transparent to-emerald-400" />
          </motion.div>
          
          <motion.h2
            className="text-6xl md:text-7xl font-bold bg-gradient-to-r from-white via-emerald-100 to-emerald-300 bg-clip-text text-transparent mb-4"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            My Work Showcase
          </motion.h2>
          
          <motion.p
            className="text-gray-300 text-xl max-w-3xl mx-auto leading-relaxed"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.4 }}
          >
            Explore my latest projects and creative solutions
          </motion.p>
        </motion.div>

        {/* Enhanced Project Card */}
        <AnimatePresence mode="wait">
          <motion.div
            key={slides[index].id}
            className="mx-auto w-full max-w-5xl perspective-1000"
            initial={{ opacity: 0, y: 50, rotateX: 15, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, rotateX: 0, scale: 1 }}
            exit={{ opacity: 0, y: -30, scale: 0.95 }}
            transition={{ ...springSoft, duration: 0.8 }}
            variants={cardV}
          >
            <div className="relative group">
              {/* Glow Effect */}
              <motion.div
                className="absolute -inset-4 rounded-3xl bg-gradient-to-r from-emerald-500/20 to-cyan-500/20 blur-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-700"
                animate={{
                  scale: [1, 1.05, 1],
                }}
                transition={{ duration: 4, repeat: Infinity }}
              />
              
              {/* Main Card Container */}
              <div className="relative backdrop-blur-xl bg-white/10 rounded-3xl border border-white/20 shadow-2xl overflow-hidden group-hover:border-emerald-400/50 transition-all duration-500">
                {/* Featured Badge */}
                {slides[index].featured && (
                  <motion.div
                    className="absolute top-6 left-6 z-20 px-4 py-2 rounded-full bg-gradient-to-r from-emerald-500 to-cyan-500 text-black text-sm font-bold shadow-lg"
                    initial={{ scale: 0, rotate: -180 }}
                    animate={{ scale: 1, rotate: 0 }}
                    transition={{ delay: 0.5, type: "spring", stiffness: 200 }}
                  >
                    ⭐ Featured
                  </motion.div>
                )}

                {/* Image Section with 3D Effect */}
                <div className="relative overflow-hidden rounded-t-3xl">
                  <motion.img
                    src={slides[index].image}
                    alt={slides[index].title}
                    className="w-full h-[300px] md:h-[500px] object-cover group-hover:scale-105 transition-transform duration-700"
                    draggable={false}
                    whileHover={{ scale: 1.02 }}
                    transition={{ duration: 0.6 }}
                  />
                  
                  {/* Overlay Gradient */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
                  
                  {/* Navigation Dots */}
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
                        whileHover={{ scale: 1.2 }}
                        whileTap={{ scale: 0.9 }}
                      />
                    ))}
                  </div>
                </div>

                {/* Content Section */}
                <div className="p-8 md:p-10">
                  <motion.h3
                    className="text-3xl md:text-4xl font-bold text-white mb-4 group-hover:text-emerald-300 transition-colors duration-300"
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.2 }}
                  >
                    {slides[index].title}
                  </motion.h3>
                  
                  <motion.p
                    className="text-gray-300 text-lg leading-relaxed mb-6"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.3 }}
                  >
                    {slides[index].desc}
                  </motion.p>

                  {/* Tech Stack */}
                  <motion.div
                    className="flex flex-wrap gap-3 mb-8"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.4 }}
                  >
                    {slides[index].stack.map((tech, i) => (
                      <motion.span
                        key={tech}
                        className="px-4 py-2 rounded-full bg-emerald-500/20 border border-emerald-500/40 text-emerald-300 text-sm font-medium backdrop-blur-sm hover:bg-emerald-500/30 transition-colors duration-300"
                        initial={{ opacity: 0, scale: 0.8 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ delay: 0.5 + i * 0.1 }}
                        whileHover={{ scale: 1.05 }}
                      >
                        {tech}
                      </motion.span>
                    ))}
                  </motion.div>

                  {/* Action Buttons */}
                  <motion.div
                    className="flex gap-4 flex-wrap"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.6 }}
                  >
                    {slides[index].liveUrl && (
                      <motion.a
                        href={slides[index].liveUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="group/btn px-6 py-3 rounded-xl bg-gradient-to-r from-emerald-500 to-cyan-500 text-black font-bold hover:from-emerald-400 hover:to-cyan-400 transition-all duration-300 shadow-lg hover:shadow-emerald-500/50 flex items-center gap-2"
                        whileHover={{ scale: 1.05, y: -2 }}
                        whileTap={{ scale: 0.95 }}
                      >
                        <span>Live Demo</span>
                        <motion.span
                          className="group-hover/btn:translate-x-1 transition-transform duration-300"
                        >
                          →
                        </motion.span>
                      </motion.a>
                    )}
                    
                    {slides[index].githubUrl && (
                      <motion.a
                        href={slides[index].githubUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="px-6 py-3 rounded-xl border border-white/30 text-white hover:border-emerald-400 hover:text-emerald-300 transition-all duration-300 backdrop-blur-sm flex items-center gap-2"
                        whileHover={{ scale: 1.05, y: -2 }}
                        whileTap={{ scale: 0.95 }}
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

        {/* Enhanced Navigation Controls */}
        <motion.div
          className="mt-12 flex items-center justify-center gap-6"
          variants={controlsV}
        >
          <motion.button
            onClick={prev}
            className="group relative p-4 rounded-full border border-emerald-500/50 bg-black/30 backdrop-blur-sm hover:border-emerald-400 hover:bg-emerald-500/20 transition-all duration-300"
            whileHover={{ scale: 1.1, rotateY: 10 }}
            whileTap={{ scale: 0.9 }}
          >
            <motion.span
              className="text-2xl text-emerald-300 group-hover:text-white transition-colors duration-300"
              animate={{ x: [-1, 1, -1] }}
              transition={{ duration: 2, repeat: Infinity }}
            >
              ←
            </motion.span>
          </motion.button>

          {/* Progress Indicator */}
          <div className="flex items-center gap-2">
            <span className="text-emerald-300 text-sm font-mono">
              {String(index + 1).padStart(2, '0')}
            </span>
            <div className="w-16 h-1 bg-white/20 rounded-full overflow-hidden">
              <motion.div
                className="h-full bg-gradient-to-r from-emerald-400 to-cyan-400 rounded-full"
                initial={{ width: "0%" }}
                animate={{ width: `${((index + 1) / slides.length) * 100}%` }}
                transition={{ duration: 0.5 }}
              />
            </div>
            <span className="text-gray-400 text-sm font-mono">
              {String(slides.length).padStart(2, '0')}
            </span>
          </div>

          <motion.button
            onClick={next}
            className="group relative p-4 rounded-full border border-emerald-500/50 bg-black/30 backdrop-blur-sm hover:border-emerald-400 hover:bg-emerald-500/20 transition-all duration-300"
            whileHover={{ scale: 1.1, rotateY: -10 }}
            whileTap={{ scale: 0.9 }}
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

        {/* Enhanced CTA Section */}
        <motion.div
          className="mt-16 text-center"
          variants={controlsV}
        >
          <motion.a
            href="#contact"
            className="group relative inline-flex items-center gap-4 px-10 py-5 rounded-2xl bg-gradient-to-r from-emerald-500 to-cyan-500 text-black text-xl font-bold overflow-hidden"
            whileHover={{ scale: 1.05, y: -3 }}
            whileTap={{ scale: 0.95 }}
          >
            <motion.div
              className="absolute inset-0 bg-gradient-to-r from-emerald-400 to-cyan-400 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
            />
            <span className="relative z-10">View All Projects</span>
            <motion.span
              className="relative z-10 text-2xl group-hover:translate-x-2 transition-transform duration-300"
            >
              ✨
            </motion.span>
          </motion.a>
        </motion.div>
      </motion.div>
    </section>
  );
}
