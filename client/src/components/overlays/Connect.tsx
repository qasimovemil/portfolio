import { motion, useInView } from "framer-motion";
import { useRef } from "react";

/** —— SVG Icon helpers —— */
const GitHubIcon = () => (
  <svg viewBox="0 0 24 24" className="w-6 h-6 text-black" fill="currentColor" aria-hidden>
    <path d="M12 .5C5.65.5.5 5.65.5 12c0 5.09 3.29 9.39 7.86 10.91.58.11.79-.25.79-.55 0-.27-.01-1.15-.02-2.08-3.2.69-3.88-1.54-3.88-1.54-.52-1.33-1.27-1.68-1.27-1.68-1.04-.71.08-.7.08-.7 1.15.08 1.76 1.18 1.76 1.18 1.02 1.75 2.67 1.25 3.32.95.1-.74.4-1.25.72-1.54-2.55-.29-5.23-1.28-5.23-5.7 0-1.26.45-2.29 1.18-3.1-.12-.29-.51-1.46.11-3.04 0 0 .96-.31 3.15 1.18a10.91 10.91 0 0 1 2.87-.39c.97 0 1.95.13 2.87.39 2.19-1.49 3.15-1.18 3.15-1.18.62 1.58.23 2.75.11 3.04.73.81 1.18 1.84 1.18 3.1 0 4.43-2.69 5.4-5.25 5.68.41.35.77 1.04.77 2.1 0 1.52-.01 2.74-.01 3.11 0 .3.21.66.8.55A10.52 10.52 0 0 0 23.5 12C23.5 5.65 18.35.5 12 .5Z" />
  </svg>
);

const LinkedInIcon = () => (
  <svg viewBox="0 0 24 24" className="w-8 h-8" fill="currentColor" aria-hidden>
    <path d="M4.98 3.5A2.5 2.5 0 1 0 5 8.5a2.5 2.5 0 0 0-.02-5ZM3 9h4v12H3zM9 9h3.8v1.7h.05c.53-.95 1.83-1.95 3.77-1.95 4.03 0 4.78 2.64 4.78 6.07V21h-4v-5.3c0-1.26-.02-2.88-1.76-2.88-1.76 0-2.03 1.38-2.03 2.8V21H9z"/>
  </svg>
);

const TwitterIcon = () => (
  <svg viewBox="0 0 24 24" className="w-8 h-8" fill="currentColor" aria-hidden>
    <path d="M22.46 6c-.77.35-1.6.59-2.46.69a4.27 4.27 0 0 0 1.87-2.36 8.53 8.53 0 0 1-2.71 1.03 4.25 4.25 0 0 0-7.37 3.88A12.08 12.08 0 0 1 3.15 4.9a4.24 4.24 0 0 0 1.32 5.67 4.22 4.22 0 0 1-1.92-.53v.05a4.26 4.26 0 0 0 3.41 4.17 4.3 4.3 0 0 1-1.91.07 4.26 4.26 0 0 0 3.98 2.96A8.53 8.53 0 0 1 2 19.54a12.03 12.03 0 0 0 6.53 1.92c7.84 0 12.13-6.5 12.13-12.13 0-.18-.01-.35-.02-.53A8.65 8.65 0 0 0 22.46 6Z"/>
  </svg>
);

const CalendlyIcon = () => (
  <svg viewBox="0 0 24 24" className="w-8 h-8" fill="currentColor" aria-hidden>
    <path d="M8 2a1 1 0 0 0-1 1v1H5a3 3 0 0 0-3 3v10a3 3 0 0 0 3 3h14a3 3 0 0 0 3-3V7a3 3 0 0 0-3-3h-2V3a1 1 0 1 0-2 0v1H9V3a1 1 0 0 0-1-1ZM4 9h16v8a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V9Z"/>
  </svg>
);

const TelegramIcon = () => (
  <svg viewBox="0 0 24 24" className="w-8 h-8" fill="currentColor" aria-hidden>
    <path d="M9.04 15.08 8.87 19l2.94-2.72 4.87 3.56c.56.26 1.03.13 1.17-.52l2.12-9.96c.22-.96-.37-1.34-1.02-1.11l-13.3 5.14c-.91.35-.89.86-.16 1.09l3.41 1.06 7.92-4.95-6.78 5.49Z"/>
  </svg>
);

/** —— Links (GitHub xüsusi stillə) —— */
const links = [
  {
    label: "Github",
    href: "https://github.com/your-username",
    bg: "bg-gradient-to-r from-[#333] to-[#222]",
    hoverBg: "hover:from-[#444] hover:to-[#333]",
    right: (
      <div className="w-10 h-10 rounded-full bg-white flex items-center justify-center shadow-md transition group-hover:shadow-[0_0_22px_rgba(255,255,255,.65)] group-hover:scale-110">
        <GitHubIcon />
      </div>
    ),
  },
  {
    label: "LinkedIn",
    href: "https://linkedin.com/in/your-username",
    bg: "bg-gradient-to-r from-[#0a66c2] to-[#0856a3]",
    hoverBg: "hover:from-[#0c75d6] hover:to-[#0963b5]",
    right: <LinkedInIcon />,
  },
  {
    label: "Twitter",
    href: "https://twitter.com/your-username",
    bg: "bg-gradient-to-r from-[#1da1f2] to-[#1890d8]",
    hoverBg: "hover:from-[#2aabf5] hover:to-[#209ae2]",
    right: <TwitterIcon />,
  },
  {
    label: "Calendly",
    href: "https://calendly.com/your-username",
    bg: "bg-gradient-to-r from-[#0b61ff] to-[#0952d9]",
    hoverBg: "hover:from-[#1e6fff] hover:to-[#1560e3]",
    right: <CalendlyIcon />,
  },
  {
    label: "Telegram",
    href: "https://t.me/your-username",
    bg: "bg-gradient-to-r from-[#229ED9] to-[#1e8bc7]",
    hoverBg: "hover:from-[#2ea8e3] hover:to-[#2695d1]",
    right: <TelegramIcon />,
  },
];

export default function Connect() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.3 });

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        when: "beforeChildren",
        staggerChildren: 0.1,
        duration: 0.6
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
      y: 50, 
      scale: 0.9,
      rotateX: 15
    },
    visible: {
      opacity: 1,
      y: 0,
      scale: 1,
      rotateX: 0,
      transition: {
        type: "spring",
        stiffness: 80,
        damping: 20
      }
    }
  };

  return (
    <section className="relative py-24 overflow-hidden">
      {/* Enhanced Background */}
      <div className="absolute inset-0 bg-gradient-to-br from-gray-950 via-black to-emerald-950/30" />
      
      {/* Animated Background Elements */}
      <div className="absolute inset-0">
        <motion.div
          className="absolute top-1/4 left-1/4 w-96 h-96 bg-emerald-500/10 rounded-full blur-3xl"
          animate={{
            scale: [1, 1.3, 1],
            opacity: [0.3, 0.7, 0.3],
            x: [0, 80, 0],
            y: [0, -50, 0]
          }}
          transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
        />
        <motion.div
          className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-cyan-500/10 rounded-full blur-3xl"
          animate={{
            scale: [1.2, 1, 1.2],
            opacity: [0.2, 0.6, 0.2],
            x: [0, -60, 0],
            y: [0, 40, 0]
          }}
          transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
        />
      </div>

      {/* Floating Particles */}
      <div className="absolute inset-0 overflow-hidden">
        {[...Array(12)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-1 h-1 bg-emerald-400/30 rounded-full"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
            }}
            animate={{
              y: [0, -120, 0],
              opacity: [0, 1, 0],
              scale: [0, 1.5, 0]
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
        className="relative z-10"
        variants={containerVariants}
        initial="hidden"
        animate={inView ? "visible" : "hidden"}
      >
        {/* Enhanced Title */}
        <div className="max-w-[1200px] mx-auto px-6">
          <motion.div 
            className="text-center mb-16"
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
                <span className="relative z-10">Connect With Me</span>
                <div className="absolute inset-0 rounded-2xl bg-gradient-to-r from-emerald-500/20 to-cyan-500/20 blur-sm" />
              </motion.span>
              <div className="w-16 h-px bg-gradient-to-l from-transparent to-emerald-400" />
            </motion.div>
            
            <motion.h2
              className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-white via-emerald-100 to-emerald-300 bg-clip-text text-transparent mb-4"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
            >
              Let's Build Something Amazing
            </motion.h2>
            
            <motion.p
              className="text-gray-400 text-lg max-w-2xl mx-auto"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.4 }}
            >
              Ready to collaborate? Reach out through any of these platforms
            </motion.p>
          </motion.div>
        </div>

        {/* Enhanced Links Grid */}
        <div className="relative">
          {/* Glassmorphism Container */}
          <div className="max-w-[1200px] mx-auto px-6">
            <motion.div 
              className="relative backdrop-blur-xl bg-white/5 rounded-3xl border border-white/10 p-8 shadow-2xl"
              variants={cardVariants}
            >
              {/* Inner glow */}
              <div className="absolute inset-2 rounded-2xl border border-emerald-500/20 pointer-events-none" />
              
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-6">
                {links.map((item, index) => (
                  <motion.a
                    key={item.label}
                    href={item.href}
                    target="_blank"
                    rel="noreferrer"
                    aria-label={item.label}
                    className={`group relative ${item.bg} ${item.hoverBg} text-white rounded-2xl p-6 flex flex-col items-center justify-center gap-4 transition-all duration-500 border border-white/10 hover:border-emerald-400/50 shadow-lg hover:shadow-2xl overflow-hidden perspective-1000`}
                    variants={cardVariants}
                    whileHover={{
                      scale: 1.05,
                      y: -8,
                      rotateX: 5,
                      rotateY: 2
                    }}
                    whileTap={{ scale: 0.95 }}
                    transition={{ type: "spring", stiffness: 300, damping: 30 }}
                  >
                    {/* Glow effect */}
                    <motion.div
                      className="absolute inset-0 bg-gradient-to-r from-emerald-500/20 to-cyan-500/20 opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                    />
                    
                    {/* Icon */}
                    <motion.div
                      className="relative z-10 opacity-95 group-hover:scale-110 transition-transform duration-300"
                      whileHover={{ rotate: 360 }}
                      transition={{ duration: 0.6 }}
                    >
                      {item.right}
                    </motion.div>
                    
                    {/* Label */}
                    <motion.span 
                      className="relative z-10 font-bold text-lg group-hover:text-emerald-300 transition-colors duration-300"
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: index * 0.1 + 0.3 }}
                    >
                      {item.label}
                    </motion.span>
                    
                    {/* Hover border effect */}
                    <div className="absolute inset-0 rounded-2xl border-2 border-transparent group-hover:border-emerald-400/50 transition-colors duration-300" />
                  </motion.a>
                ))}
              </div>
            </motion.div>
          </div>

          {/* Enhanced Mail CTA */}
          <motion.div
            className="mt-12 max-w-[1200px] mx-auto px-6"
            variants={cardVariants}
          >
            <motion.a
              href={`mailto:emilqasimovn1@gmail.com?subject=${encodeURIComponent(
                "Salam Emil! Görüşmək istəyirəm"
              )}&body=${encodeURIComponent(
                "Salam Emil,\n\nSizinlə əlaqə saxlamaq istəyirəm. Zəhmət olmasa cavablandırın.\n\nHörmətlə,\n[Ad Soyad]"
              )}`}
              className="group relative block w-full bg-gradient-to-r from-emerald-500 to-cyan-500 hover:from-emerald-400 hover:to-cyan-400 rounded-3xl p-8 text-center text-black font-bold text-2xl md:text-3xl shadow-2xl hover:shadow-emerald-500/50 transition-all duration-500 overflow-hidden"
              whileHover={{ 
                scale: 1.02, 
                y: -4,
                boxShadow: "0 25px 50px rgba(16,185,129,0.4)"
              }}
              whileTap={{ scale: 0.98 }}
            >
              {/* Background animation */}
              <motion.div
                className="absolute inset-0 bg-gradient-to-r from-emerald-400 to-cyan-400 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
              />
              
              {/* Content */}
              <div className="relative z-10 flex items-center justify-center gap-4">
                <motion.span
                  animate={{ x: [0, 5, 0] }}
                  transition={{ duration: 2, repeat: Infinity }}
                >
                  SHOOT ME A MAIL
                </motion.span>
                <motion.span
                  className="text-3xl"
                  animate={{ 
                    rotate: [0, 10, -10, 0],
                    scale: [1, 1.1, 1]
                  }}
                  transition={{ duration: 2, repeat: Infinity }}
                >
                  ✉️
                </motion.span>
              </div>
              
              {/* Decorative elements */}
              <motion.div
                className="absolute top-4 left-4 w-3 h-3 bg-white/30 rounded-full"
                animate={{ scale: [1, 1.5, 1], opacity: [0.3, 0.8, 0.3] }}
                transition={{ duration: 2, repeat: Infinity }}
              />
              <motion.div
                className="absolute top-4 right-4 w-3 h-3 bg-white/30 rounded-full"
                animate={{ scale: [1.5, 1, 1.5], opacity: [0.8, 0.3, 0.8] }}
                transition={{ duration: 2, repeat: Infinity }}
              />
              <motion.div
                className="absolute bottom-4 left-4 w-3 h-3 bg-white/30 rounded-full"
                animate={{ scale: [1, 1.5, 1], opacity: [0.3, 0.8, 0.3] }}
                transition={{ duration: 2, repeat: Infinity, delay: 1 }}
              />
              <motion.div
                className="absolute bottom-4 right-4 w-3 h-3 bg-white/30 rounded-full"
                animate={{ scale: [1.5, 1, 1.5], opacity: [0.8, 0.3, 0.8] }}
                transition={{ duration: 2, repeat: Infinity, delay: 1 }}
              />
            </motion.a>
          </motion.div>
        </div>
      </motion.div>
    </section>
  );
}
