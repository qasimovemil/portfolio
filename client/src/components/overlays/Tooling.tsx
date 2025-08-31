import React from "react";
import { motion } from "framer-motion";

type Tech = {
  name: string;
  icon?: string;
  label?: string;
  invert?: boolean;
  category?: string;
};

const techs: Tech[] = [
  { name: "React", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg", category: "Frontend" },
  { name: "JavaScript", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/javascript/javascript-original.svg", category: "Language" },
  { name: "TypeScript", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/typescript/typescript-original.svg", category: "Language" },
  { name: "TSX", label: "TSX", category: "Language" },
  { name: "Next.js", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nextjs/nextjs-original.svg", invert: true, category: "Framework" },
  { name: "Socket.io", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/socketio/socketio-original.svg", invert: true, category: "Tools" },
  { name: "AI / LLM", label: "AI", category: "AI" },
  { name: "Tailwind", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/tailwindcss/tailwindcss-plain.svg", category: "Styling" },
  { name: "Redux Toolkit", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/redux/redux-original.svg", category: "State" },
  { name: "Node.js", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nodejs/nodejs-original.svg", category: "Backend" },
  { name: "Express", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/express/express-original.svg", invert: true, category: "Backend" },
  { name: "MongoDB", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mongodb/mongodb-original.svg", category: "Database" },
];

/* ---- Gözəl animasiya variantları ---- */
const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      duration: 0.6,
      when: "beforeChildren",
      staggerChildren: 0.08
    }
  }
};

const cardVariants = {
  hidden: { 
    opacity: 0, 
    y: 30, 
    scale: 0.8,
    rotateX: -15
  },
  visible: { 
    opacity: 1, 
    y: 0, 
    scale: 1,
    rotateX: 0,
    transition: { 
      type: "spring", 
      stiffness: 100, 
      damping: 12,
      duration: 0.6
    } 
  }
};

const floatingAnimation = {
  y: [0, -8, 0],
  transition: {
    duration: 3,
    repeat: Infinity,
    ease: "easeInOut"
  }
};

const glowPulse = {
  animate: {
    boxShadow: [
      "0 0 20px rgba(16,185,129,0.3), inset 0 0 20px rgba(16,185,129,0.1)",
      "0 0 40px rgba(16,185,129,0.6), inset 0 0 30px rgba(16,185,129,0.2)",
      "0 0 20px rgba(16,185,129,0.3), inset 0 0 20px rgba(16,185,129,0.1)"
    ]
  },
  transition: { duration: 2, repeat: Infinity, ease: "easeInOut" }
};

const Tooling: React.FC = () => {
  return (
    <section className="relative py-32 overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-gray-900 via-black to-emerald-950/20" />
            <div className="absolute inset-0">
        <motion.div 
          className="absolute top-20 left-10 w-72 h-72 bg-emerald-500/10 rounded-full blur-3xl"
          animate={{ 
            scale: [1, 1.2, 1],
            opacity: [0.3, 0.6, 0.3]
          }}
          transition={{ duration: 4, repeat: Infinity }}
        />
        <motion.div 
          className="absolute bottom-20 right-10 w-96 h-96 bg-cyan-500/10 rounded-full blur-3xl"
          animate={{ 
            scale: [1.2, 1, 1.2],
            opacity: [0.2, 0.5, 0.2]
          }}
          transition={{ duration: 5, repeat: Infinity }}
        />
      </div>

      <motion.div
        className="relative z-10 mx-auto max-w-7xl px-6"
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.3 }}
      >
        <div className="text-center mb-20">
          <motion.div
            className="inline-flex items-center gap-3 mb-6"
            initial={{ opacity: 0, y: -20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <div className="w-12 h-px bg-gradient-to-r from-transparent to-emerald-400" />
            <motion.span
              className="px-6 py-2 rounded-full border border-emerald-500/50 bg-emerald-500/10 text-emerald-300 text-sm uppercase tracking-widest font-semibold backdrop-blur-sm"
              {...glowPulse}
            >
              MY TOOLBOX
            </motion.span>
            <div className="w-12 h-px bg-gradient-to-l from-transparent to-emerald-400" />
          </motion.div>
          
          <motion.h2
            className="text-5xl md:text-6xl font-bold bg-gradient-to-r from-white via-emerald-100 to-emerald-300 bg-clip-text text-transparent mb-4"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            Technologies & Tools
          </motion.h2>
          
          <motion.p
            className="text-gray-400 text-lg max-w-2xl mx-auto"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.4 }}
          >
            Cutting-edge technologies I use to bring ideas to life
          </motion.p>
        </div>

        {/* Gözəl kart sistemi */}
        <motion.div 
          className="relative"
          variants={containerVariants}
        >
          {/* Glassmorphism konteyner */}
          <div className="relative backdrop-blur-xl bg-white/5 rounded-3xl border border-white/10 p-8 shadow-2xl">
            {/* İçəridəki neon border */}
            <div className="absolute inset-2 rounded-2xl border border-emerald-500/20 pointer-events-none" />
            
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-6">
              {techs.map((tech, index) => (
                <motion.div
                  key={tech.name}
                  variants={cardVariants}
                  whileHover={{
                    scale: 1.05,
                    y: -10,
                    rotateY: 5,
                    rotateX: 5,
                  }}
                  className="group relative perspective-1000"
                >
                  {/* Hover effekti üçün background glow */}
                  <motion.div
                    className="absolute inset-0 rounded-2xl bg-emerald-500/20 blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                    initial={false}
                  />
                  
                  {/* Əsas kart */}
                  <div className="relative backdrop-blur-md bg-gradient-to-br from-white/10 to-white/5 rounded-2xl border border-white/20 p-6 hover:border-emerald-400/50 transition-all duration-500 group-hover:shadow-xl group-hover:shadow-emerald-500/25">
                    {/* Üst neon xətt */}
                    <div className="absolute top-0 left-1/2 transform -translate-x-1/2 w-8 h-px bg-gradient-to-r from-transparent via-emerald-400 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                    
                    {/* İkon və ya label */}
                    <motion.div 
                      className="flex flex-col items-center gap-3"
                      {...floatingAnimation}
                      transition={{
                        ...floatingAnimation.transition,
                        delay: index * 0.1
                      }}
                    >
                      {tech.icon ? (
                        <div className="relative">
                          <motion.div
                            className="absolute inset-0 rounded-lg bg-emerald-500/20 blur-md opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                          />
                          <motion.img
                            src={tech.icon}
                            alt={`${tech.name} icon`}
                            className={`relative w-10 h-10 object-contain transition-all duration-300 group-hover:scale-110 ${
                              tech.invert ? "invert group-hover:invert-0 group-hover:brightness-0 group-hover:saturate-100 group-hover:hue-rotate-90" : ""
                            }`}
                            loading="lazy"
                          />
                        </div>
                      ) : (
                        <motion.div
                          className="relative w-10 h-10 rounded-lg border border-emerald-500/50 bg-emerald-500/20 flex items-center justify-center backdrop-blur-sm group-hover:border-emerald-400 group-hover:bg-emerald-400/30 transition-all duration-300"
                          whileHover={{ rotate: 360 }}
                          transition={{ duration: 0.6 }}
                        >
                          <span className="text-xs font-bold text-emerald-300 group-hover:text-white transition-colors duration-300">
                            {tech.label}
                          </span>
                        </motion.div>
                      )}
                      
                      {/* Texnologiya adı */}
                      <div className="text-center">
                        <h3 className="text-sm font-semibold text-white/90 group-hover:text-emerald-300 transition-colors duration-300 mb-1">
                          {tech.name}
                        </h3>
                        {tech.category && (
                          <span className="text-xs text-gray-500 group-hover:text-emerald-400 transition-colors duration-300">
                            {tech.category}
                          </span>
                        )}
                      </div>
                    </motion.div>
                    
                    {/* Alt neon xətt */}
                    <div className="absolute bottom-0 left-1/2 transform -translate-x-1/2 w-8 h-px bg-gradient-to-r from-transparent via-emerald-400 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
          
          {/* Dekorativ elementlər */}
          <motion.div
            className="absolute -top-4 -left-4 w-8 h-8 border-l-2 border-t-2 border-emerald-400/50"
            animate={{ opacity: [0.5, 1, 0.5] }}
            transition={{ duration: 2, repeat: Infinity }}
          />
          <motion.div
            className="absolute -bottom-4 -right-4 w-8 h-8 border-r-2 border-b-2 border-emerald-400/50"
            animate={{ opacity: [0.5, 1, 0.5] }}
            transition={{ duration: 2, repeat: Infinity, delay: 1 }}
          />
        </motion.div>
      </motion.div>
    </section>
  );
};

export default Tooling;
