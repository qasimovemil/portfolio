import { motion } from "framer-motion";

const container = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { when: "beforeChildren", staggerChildren: 0.1 }
  }
};

const fromLeft = {
  hidden: { opacity: 0, x: -60 },
  visible: {
    opacity: 1,
    x: 0,
    transition: { type: "spring", stiffness: 60, damping: 20, duration: 1 }
  }
};

const fromRight = {
  hidden: { opacity: 0, x: 60 },
  visible: {
    opacity: 1,
    x: 0,
    transition: { type: "spring", stiffness: 60, damping: 20, duration: 1, delay: 0.1 }
  }
};

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-[#0b0b0c] via-[#0b1410] to-[#0e2013]" />
      <div className="absolute inset-0 opacity-40 bg-[url('https://www.transparenttextures.com/patterns/stardust.png')]" />

      <motion.div
        className="relative z-10 w-full max-w-[1280px] px-6 lg:px-12 grid md:grid-cols-2 gap-10 lg:gap-20 items-center"
        variants={container}
        initial="hidden"
        animate="visible"
      >
        <motion.div className="space-y-6" variants={fromLeft}>
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-green-900/60 text-green-300 text-sm font-semibold">
            <motion.span
              className="inline-block text-lg"
              style={{ transformOrigin: "70% 70%" }}
              animate={{ rotate: [0, 15, 0, 10, 0] }}
              transition={{ duration: 2.4, repeat: Infinity, ease: "easeInOut" }}
              aria-hidden
            >
              ✌️
            </motion.span>
            Hi There! I'm Onyedika
          </div>

          {/* Başlıq */}
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold leading-tight text-white max-w-[600px]">
            A <span className="text-green-400">Frontend Engineer</span>. I Help{" "}
            <span className="text-white">Startups</span>{" "}
            <span className="text-green-400">Launch</span> And{" "}
            <span className="text-green-400">Grow</span> Their Products
          </h1>

          {/* Təsvir */}
          <p className="text-gray-300 text-base max-w-[500px] leading-relaxed">
            I am a software engineer with more than four years of experience,
            recognized as a practical and effective developer. Experienced in
            leading cross-functional teams in a time-pressured setting to
            complete projects on schedule and within budget.
          </p>
        </motion.div>

        {/* Sağ tərəf */}
        <motion.div className="flex justify-center md:justify-end" variants={fromRight}>
          <img
            src="https://cdn-icons-png.flaticon.com/512/4086/4086652.png"
            alt="Frontend Engineer"
            className="w-[350px] md:w-[400px] lg:w-[460px] h-auto drop-shadow-lg"
          />
        </motion.div>
      </motion.div>
    </section>
  );
}
