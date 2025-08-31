// Featured.tsx
import { motion, useInView, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";

export default function Featured() {
  const ref = useRef<HTMLDivElement>(null);
  const cardRef = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.35 });
  
  // Parallax scroll effect
  const { scrollYProgress } = useScroll({
    target: cardRef,
    offset: ["start end", "end start"]
  });
  
  const y = useTransform(scrollYProgress, [0, 1], [100, -100]);
  const opacity = useTransform(scrollYProgress, [0, 0.2, 0.8, 1], [0, 1, 1, 0]);

  // Enhanced animations
  const containerVariants = {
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

  const titleVariants = {
    hidden: { opacity: 0, y: -30, scale: 0.9 },
    visible: {
      opacity: 1,
      y: 0,
      scale: 1,
      transition: {
        type: "spring",
        stiffness: 100,
        damping: 15,
        duration: 0.8
      }
    }
  };

  const cardVariants = {
    hidden: { 
      opacity: 0, 
      y: 60, 
      scale: 0.9,
      rotateX: 15,
      filter: "blur(8px) saturate(0.3)"
    },
    visible: {
      opacity: 1,
      y: 0,
      scale: 1,
      rotateX: 0,
      filter: "blur(0px) saturate(1)",
      transition: {
        type: "spring",
        stiffness: 60,
        damping: 20,
        duration: 1.2
      }
    }
  };

  return (
    <section className="relative py-32 overflow-hidden">
      {/* Enhanced Background */}
      <div className="absolute inset-0 bg-gradient-to-br from-gray-900 via-black to-emerald-950/30" />
      
      {/* Animated Background Elements */}
      <div className="absolute inset-0">
        <motion.div
          className="absolute top-1/4 left-1/4 w-72 h-72 bg-emerald-500/10 rounded-full blur-3xl"
          animate={{
            scale: [1, 1.2, 1],
            opacity: [0.3, 0.6, 0.3],
            x: [0, 50, 0],
            y: [0, -30, 0]
          }}
          transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
        />
        <motion.div
          className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-cyan-500/10 rounded-full blur-3xl"
          animate={{
            scale: [1.2, 1, 1.2],
            opacity: [0.2, 0.5, 0.2],
            x: [0, -40, 0],
            y: [0, 20, 0]
          }}
          transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
        />
      </div>

      {/* Floating Particles */}
      <div className="absolute inset-0 overflow-hidden">
        {[...Array(20)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-1 h-1 bg-emerald-400/30 rounded-full"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
            }}
            animate={{
              y: [0, -100, 0],
              opacity: [0, 1, 0],
              scale: [0, 1, 0]
            }}
            transition={{
              duration: 4 + Math.random() * 4,
              repeat: Infinity,
              delay: Math.random() * 4,
              ease: "easeInOut"
            }}
          />
        ))}
      </div>

      <motion.div
        ref={ref}
        className="relative z-10 mx-auto max-w-[1200px] px-6"
        variants={containerVariants}
        initial="hidden"
        animate={inView ? "visible" : "hidden"}
      >
        {/* Enhanced Title Section */}
        <motion.div 
          className="text-center mb-20"
          variants={titleVariants}
        >
          <motion.div
            className="inline-flex items-center gap-4 mb-8"
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <div className="w-16 h-px bg-gradient-to-r from-transparent to-emerald-400" />
            <motion.span
              className="relative px-8 py-4 rounded-2xl border-2 border-emerald-500/70 bg-black/40 text-emerald-300 tracking-[.25em] uppercase font-bold backdrop-blur-xl shadow-2xl"
              animate={{
                boxShadow: [
                  "0 0 20px rgba(16,185,129,0.3), inset 0 0 20px rgba(16,185,129,0.1)",
                  "0 0 40px rgba(16,185,129,0.6), inset 0 0 30px rgba(16,185,129,0.2)",
                  "0 0 20px rgba(16,185,129,0.3), inset 0 0 20px rgba(16,185,129,0.1)"
                ]
              }}
              transition={{ duration: 3, repeat: Infinity }}
              whileHover={{ scale: 1.05, rotate: 1 }}
            >
              <span className="relative z-10">Featured Work</span>
              <div className="absolute inset-0 rounded-2xl bg-gradient-to-r from-emerald-500/20 to-cyan-500/20 blur-sm" />
            </motion.span>
            <div className="w-16 h-px bg-gradient-to-l from-transparent to-emerald-400" />
          </motion.div>
          
          <motion.h2
            className="text-5xl md:text-6xl font-bold bg-gradient-to-r from-white via-emerald-100 to-emerald-300 bg-clip-text text-transparent mb-4"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            Latest Publication
          </motion.h2>
          
          <motion.p
            className="text-gray-400 text-xl max-w-2xl mx-auto"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.4 }}
          >
            Deep dive into algorithms and data structures
          </motion.p>
        </motion.div>

        {/* Enhanced Article Card */}
        <motion.article
          ref={cardRef}
          variants={cardVariants}
          className="relative mx-auto w-full max-w-[900px] perspective-1000 group"
          whileHover={{ 
            y: -12, 
            rotateX: 5,
            rotateY: 2,
            scale: 1.02
          }}
          transition={{ type: "spring", stiffness: 300, damping: 30 }}
        >
          {/* Glow Effect */}
          <motion.div
            className="absolute -inset-4 rounded-3xl bg-gradient-to-r from-emerald-500/20 to-cyan-500/20 blur-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-700"
            animate={{
              scale: [1, 1.1, 1],
            }}
            transition={{ duration: 4, repeat: Infinity }}
          />

          {/* Main Card */}
          <div className="relative backdrop-blur-xl bg-white/10 rounded-3xl border border-white/20 shadow-2xl overflow-hidden group-hover:border-emerald-400/50 transition-all duration-500">
            
            {/* Enhanced Publisher Badge */}
            <motion.div
              className="absolute left-6 top-6 z-30 backdrop-blur-xl bg-black/80 border border-emerald-500/30 rounded-2xl px-6 py-3 shadow-xl"
              initial={{ opacity: 0, scale: 0.8, rotate: -5 }}
              animate={{ opacity: 1, scale: 1, rotate: 0 }}
              transition={{ delay: 0.5, type: "spring", stiffness: 200 }}
              whileHover={{ scale: 1.05, rotate: 1 }}
            >
              <div className="flex items-center gap-2 text-sm">
                <div className="w-2 h-2 bg-emerald-400 rounded-full animate-pulse" />
                <span className="text-white/90">Published on</span>
                <motion.a
                  href="https://hackernoon.com/"
                  target="_blank"
                  rel="noreferrer"
                  className="text-emerald-400 font-bold hover:text-emerald-300 transition-colors duration-300"
                  whileHover={{ scale: 1.1 }}
                >
                  Hackernoon
                </motion.a>
              </div>
            </motion.div>

            {/* Enhanced Cover Image */}
            <div className="relative overflow-hidden">
              <motion.img
                src="https://images.unsplash.com/photo-1542751371-adc38448a05e?q=80&w=1600&auto=format&fit=crop"
                alt="Algorithms and Data Structures Cover"
                className="h-[400px] md:h-[500px] w-full object-cover group-hover:scale-110 transition-transform duration-700"
                style={{ y }}
                loading="lazy"
              />
              
              {/* Multiple Overlay Effects */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
              <div className="absolute inset-0 bg-gradient-to-br from-emerald-500/30 via-transparent to-cyan-500/20 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              
              {/* Animated Border Lines */}
              <motion.div
                className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-emerald-400 to-transparent"
                initial={{ scaleX: 0 }}
                animate={{ scaleX: 1 }}
                transition={{ delay: 0.8, duration: 1.2 }}
              />
              <motion.div
                className="absolute bottom-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-cyan-400 to-transparent"
                initial={{ scaleX: 0 }}
                animate={{ scaleX: 1 }}
                transition={{ delay: 1, duration: 1.2 }}
              />
            </div>

            {/* Enhanced Content Section */}
            <div className="relative z-10 p-8 md:p-12">
              {/* Date Badge */}
              <motion.div
                className="inline-flex items-center gap-2 mb-6 px-4 py-2 rounded-full bg-emerald-500/20 border border-emerald-500/40 backdrop-blur-sm"
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.6 }}
              >
                <div className="w-2 h-2 bg-emerald-400 rounded-full" />
                <span className="text-emerald-300 text-sm font-medium">Sept 15, 2022</span>
              </motion.div>

              <motion.h3
                className="text-3xl md:text-4xl font-bold text-white mb-6 leading-tight group-hover:text-emerald-300 transition-colors duration-300"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4 }}
              >
                An Intro to Algorithms and Data Structures
                <span className="block text-2xl md:text-3xl text-emerald-400 font-normal mt-2">
                  (Javascript Edition)
                </span>
              </motion.h3>

              <motion.p
                className="text-gray-300 text-lg leading-relaxed mb-8 max-w-2xl"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5 }}
              >
                A comprehensive guide exploring fundamental algorithms and data structures 
                with practical JavaScript implementations. Perfect for developers looking 
                to strengthen their computer science foundation.
              </motion.p>

              {/* Enhanced CTA Section */}
              <motion.div
                className="flex items-center justify-between"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.7 }}
              >
                <div className="flex items-center gap-4">
                  <div className="flex items-center gap-2 text-gray-400">
                    <span className="text-sm">📖</span>
                    <span className="text-sm">8 min read</span>
                  </div>
                  <div className="flex items-center gap-2 text-gray-400">
                    <span className="text-sm">👥</span>
                    <span className="text-sm">12.5k views</span>
                  </div>
                </div>
                
                <motion.a
                  href="https://hackernoon.com/"
                  target="_blank"
                  rel="noreferrer"
                  className="group/btn relative overflow-hidden px-8 py-4 rounded-2xl bg-gradient-to-r from-emerald-500 to-cyan-500 text-black font-bold shadow-lg hover:shadow-emerald-500/50 transition-all duration-300"
                  whileHover={{ scale: 1.05, y: -2 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <motion.div
                    className="absolute inset-0 bg-gradient-to-r from-emerald-400 to-cyan-400 opacity-0 group-hover/btn:opacity-100 transition-opacity duration-300"
                  />
                  <div className="relative z-10 flex items-center gap-3">
                    <span>Read Article</span>
                    <motion.svg
                      viewBox="0 0 24 24"
                      className="w-5 h-5 fill-none stroke-current"
                      strokeWidth="2"
                      animate={{ x: [0, 3, 0] }}
                      transition={{ duration: 2, repeat: Infinity }}
                    >
                      <path d="M5 12h14M13 5l7 7-7 7" strokeLinecap="round" strokeLinejoin="round" />
                    </motion.svg>
                  </div>
                </motion.a>
              </motion.div>
            </div>

            {/* Decorative Corner Elements */}
            <motion.div
              className="absolute top-4 right-4 w-6 h-6 border-t-2 border-r-2 border-emerald-400/50"
              initial={{ opacity: 0, scale: 0 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 1.2, type: "spring" }}
            />
            <motion.div
              className="absolute bottom-4 left-4 w-6 h-6 border-b-2 border-l-2 border-cyan-400/50"
              initial={{ opacity: 0, scale: 0 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 1.4, type: "spring" }}
            />
          </div>
        </motion.article>

        {/* Additional Content */}
        <motion.div
          className="mt-16 text-center"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1 }}
        >
          <motion.a
            href="#publications"
            className="group inline-flex items-center gap-3 px-8 py-4 rounded-xl border border-emerald-500/50 bg-emerald-500/10 text-emerald-300 hover:bg-emerald-500/20 hover:border-emerald-400 transition-all duration-300 backdrop-blur-sm"
            whileHover={{ scale: 1.05, y: -2 }}
          >
            <span>View All Publications</span>
            <motion.span
              className="text-lg group-hover:translate-x-1 transition-transform duration-300"
            >
              →
            </motion.span>
          </motion.a>
        </motion.div>
      </motion.div>
    </section>
  );
}
