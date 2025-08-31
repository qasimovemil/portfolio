// Quote.tsx
import { motion, useInView } from "framer-motion";
import { useRef } from "react";

type Props = {
  text?: string;
};

export default function Quote({
  text = "There's No Nobility In Playing Small. Be Different!",
}: Props) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.35 });

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        when: "beforeChildren",
        staggerChildren: 0.2,
        duration: 0.8,
      },
    },
  };

  const quoteVariants = {
    hidden: {
      opacity: 0,
      scale: 0.8,
      y: 50,
      rotateX: 15,
      filter: "blur(20px)",
    },
    visible: {
      opacity: 1,
      scale: 1,
      y: 0,
      rotateX: 0,
      filter: "blur(0px)",
      transition: {
        type: "spring",
        stiffness: 80,
        damping: 20,
        duration: 1.2,
      },
    },
  };

  const wordVariants = {
    hidden: { opacity: 0, y: 20, scale: 0.8 },
    visible: {
      opacity: 1,
      y: 0,
      scale: 1,
      transition: {
        type: "spring",
        stiffness: 100,
        damping: 15,
      },
    },
  };

  const words = text.split(" ");

  return (
    <section className="relative py-32 overflow-hidden">
      {/* Enhanced Background */}
      <div className="absolute inset-0 bg-gradient-to-br from-gray-950 via-black to-emerald-950/40" />

      {/* Animated Background Elements */}
      <div className="absolute inset-0">
        <motion.div
          className="absolute top-1/3 left-1/4 w-80 h-80 bg-emerald-500/10 rounded-full blur-3xl"
          animate={{
            scale: [1, 1.3, 1],
            opacity: [0.3, 0.7, 0.3],
            x: [0, 60, 0],
            y: [0, -40, 0],
          }}
          transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
        />
        <motion.div
          className="absolute bottom-1/3 right-1/4 w-96 h-96 bg-cyan-500/10 rounded-full blur-3xl"
          animate={{
            scale: [1.2, 1, 1.2],
            opacity: [0.2, 0.6, 0.2],
            x: [0, -50, 0],
            y: [0, 30, 0],
          }}
          transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
        />
      </div>

      {/* Floating Particles */}
      <div className="absolute inset-0 overflow-hidden">
        {[...Array(15)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-1 h-1 bg-emerald-400/40 rounded-full"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
            }}
            animate={{
              y: [0, -150, 0],
              opacity: [0, 1, 0],
              scale: [0, 1.5, 0],
            }}
            transition={{
              duration: 5 + Math.random() * 5,
              repeat: Infinity,
              delay: Math.random() * 5,
              ease: "easeInOut",
            }}
          />
        ))}
      </div>

      <div className="mx-auto max-w-[1200px] px-6 relative z-10">
        <motion.div
          ref={ref}
          variants={containerVariants}
          initial="hidden"
          animate={inView ? "visible" : "hidden"}
          className="relative mx-auto w-full max-w-6xl perspective-1000"
        >
          {/* Enhanced Quote Container */}
          <motion.div
            variants={quoteVariants}
            className="relative group"
            whileHover={{
              y: -8,
              rotateX: 2,
              rotateY: 1,
              scale: 1.02,
            }}
            transition={{ type: "spring", stiffness: 300, damping: 30 }}
          >
            {/* Multi-layer Glow Effects */}
            <motion.div
              className="absolute -inset-8 rounded-3xl bg-gradient-to-r from-emerald-500/20 to-cyan-500/20 blur-3xl opacity-60 group-hover:opacity-100 transition-opacity duration-700"
              animate={{
                scale: [1, 1.1, 1],
              }}
              transition={{ duration: 4, repeat: Infinity }}
            />
            <motion.div className="absolute -inset-4 rounded-3xl bg-gradient-to-r from-emerald-400/30 to-cyan-400/30 blur-xl opacity-0 group-hover:opacity-60 transition-opacity duration-500" />

            {/* Main Quote Box */}
            <div className="relative backdrop-blur-2xl bg-gradient-to-br from-white/10 to-white/5 rounded-3xl border-2 border-white/20 shadow-2xl overflow-hidden group-hover:border-emerald-400/60 transition-all duration-500">
              {/* Inner Glow */}
              <div className="absolute inset-2 rounded-2xl border border-emerald-500/20 pointer-events-none group-hover:border-emerald-400/40 transition-colors duration-500" />

              {/* Enhanced Background Texture */}
              <div className="absolute inset-0 opacity-[0.15] bg-[url('https://www.transparenttextures.com/patterns/asfalt-light.png')] mix-blend-overlay" />
              <motion.div
                className="absolute inset-0 bg-gradient-to-br from-emerald-500/10 via-transparent to-cyan-500/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500"
              />

              {/* Animated Border Lines */}
              <motion.div
                className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-emerald-400 to-transparent"
                initial={{ scaleX: 0 }}
                animate={{ scaleX: inView ? 1 : 0 }}
                transition={{ delay: 0.5, duration: 1.5 }}
              />
              <motion.div
                className="absolute bottom-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-cyan-400 to-transparent"
                initial={{ scaleX: 0 }}
                animate={{ scaleX: inView ? 1 : 0 }}
                transition={{ delay: 0.7, duration: 1.5 }}
              />

              {/* Content */}
              <div className="relative p-12 sm:p-16 md:p-20 text-center">
                {/* Animated Quote Text */}
                <motion.div
                  className="font-press text-2xl sm:text-3xl md:text-4xl lg:text-5xl leading-tight text-white"
                  variants={containerVariants}
                >
                  {words.map((word, index) => (
                    <motion.span
                      key={index}
                      variants={wordVariants}
                      className="inline-block mr-3 bg-gradient-to-r from-white via-emerald-100 to-emerald-300 bg-clip-text text-transparent group-hover:from-emerald-200 group-hover:via-emerald-300 group-hover:to-cyan-300 transition-all duration-500"
                      whileHover={{
                        scale: 1.1,
                        y: -5,
                        textShadow: "0 0 20px rgba(16,185,129,0.8)",
                      }}
                      transition={{
                        type: "spring",
                        stiffness: 400,
                        damping: 10,
                        delay: index * 0.1,
                      }}
                    >
                      {word}
                    </motion.span>
                  ))}
                </motion.div>

                {/* Decorative Elements */}
                <motion.div
                  className="absolute top-8 left-8 w-4 h-4 bg-emerald-400/60 rounded-full"
                  animate={{
                    scale: [1, 1.5, 1],
                    opacity: [0.6, 1, 0.6],
                  }}
                  transition={{ duration: 2, repeat: Infinity }}
                />
                <motion.div
                  className="absolute top-8 right-8 w-4 h-4 bg-cyan-400/60 rounded-full"
                  animate={{
                    scale: [1.5, 1, 1.5],
                    opacity: [1, 0.6, 1],
                  }}
                  transition={{ duration: 2, repeat: Infinity }}
                />
                <motion.div
                  className="absolute bottom-8 left-8 w-4 h-4 bg-emerald-400/60 rounded-full"
                  animate={{
                    scale: [1, 1.5, 1],
                    opacity: [0.6, 1, 0.6],
                  }}
                  transition={{ duration: 2, repeat: Infinity, delay: 1 }}
                />
                <motion.div
                  className="absolute bottom-8 right-8 w-4 h-4 bg-cyan-400/60 rounded-full"
                  animate={{
                    scale: [1.5, 1, 1.5],
                    opacity: [1, 0.6, 1],
                  }}
                  transition={{ duration: 2, repeat: Infinity, delay: 1 }}
                />
              </div>
            </div>
          </motion.div>

          {/* Enhanced Quote Marks */}
          <motion.div
            className="absolute -top-8 left-8 md:left-12"
            initial={{ opacity: 0, scale: 0, rotate: -45 }}
            animate={{
              opacity: inView ? 1 : 0,
              scale: inView ? 1 : 0,
              rotate: 0,
            }}
            transition={{ delay: 0.8, type: "spring", stiffness: 200 }}
            whileHover={{ scale: 1.2, rotate: 5 }}
          >
            <div className="relative">
              <motion.div
                className="absolute inset-0 bg-emerald-400/40 rounded-full blur-lg"
                animate={{ scale: [1, 1.2, 1] }}
                transition={{ duration: 2, repeat: Infinity }}
              />
              <svg
                className="relative w-16 h-16 md:w-20 md:h-20 text-emerald-400 drop-shadow-lg"
                viewBox="0 0 64 64"
                fill="none"
              >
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
            animate={{
              opacity: inView ? 1 : 0,
              scale: inView ? 1 : 0,
              rotate: 180,
            }}
            transition={{ delay: 1, type: "spring", stiffness: 200 }}
            whileHover={{ scale: 1.2, rotate: 175 }}
          >
            <div className="relative">
              <motion.div
                className="absolute inset-0 bg-cyan-400/40 rounded-full blur-lg"
                animate={{ scale: [1.2, 1, 1.2] }}
                transition={{ duration: 2, repeat: Infinity }}
              />
              <svg
                className="relative w-16 h-16 md:w-20 md:h-20 text-cyan-400 drop-shadow-lg"
                viewBox="0 0 64 64"
                fill="none"
              >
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

          {/* Decorative Corner Elements */}
          <motion.div
            className="absolute top-4 left-4 w-8 h-8 border-l-2 border-t-2 border-emerald-400/50 rounded-tl-lg"
            initial={{ opacity: 0, scale: 0 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 1.5, type: "spring" }}
          />
          <motion.div
            className="absolute top-4 right-4 w-8 h-8 border-r-2 border-t-2 border-emerald-400/50 rounded-tr-lg"
            initial={{ opacity: 0, scale: 0 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 1.6, type: "spring" }}
          />
          <motion.div
            className="absolute bottom-4 left-4 w-8 h-8 border-l-2 border-b-2 border-cyan-400/50 rounded-bl-lg"
            initial={{ opacity: 0, scale: 0 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 1.7, type: "spring" }}
          />
          <motion.div
            className="absolute bottom-4 right-4 w-8 h-8 border-r-2 border-b-2 border-cyan-400/50 rounded-br-lg"
            initial={{ opacity: 0, scale: 0 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 1.8, type: "spring" }}
          />
        </motion.div>
      </div>
    </section>
  );
}
