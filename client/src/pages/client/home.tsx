import { useState, Suspense, lazy, memo } from "react";
import { motion } from "framer-motion";

// Intro component - always loaded
import RoarDockIntroOverlayText from "../../components/overlays/RoarIntroOverlay";

// Lazy-loaded components for better performance
const Hero = lazy(() => import("../../components/overlays/Hero"));
const Tooling = lazy(() => import("../../components/overlays/Tooling"));
const ProjectsSection = lazy(() => import("../../components/overlays/ProjectsSection"));
// const Featured = lazy(() => import("../../components/overlays/Featured"));
const Quote = lazy(() => import("../../components/overlays/Quote"));
const Connect = lazy(() => import("../../components/overlays/Connect"));

// Loading placeholder
const SectionLoader = memo(() => (
  <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-gray-900 via-black to-emerald-950/20">
    <motion.div
      animate={{ rotate: 360 }}
      transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
      className="w-12 h-12 border-4 border-emerald-400/30 border-t-emerald-400 rounded-full"
    />
  </div>
));

SectionLoader.displayName = "SectionLoader";

// Memoized main content component
const MainContent = memo(() => (
  <main className="bg-gradient-to-br from-gray-950 via-black to-emerald-950/20 text-white">
    <Suspense fallback={<SectionLoader />}>
      <Hero />
    </Suspense>
    <Suspense fallback={<SectionLoader />}>
      <Tooling />
    </Suspense>
    <Suspense fallback={<SectionLoader />}>
      <ProjectsSection />
    </Suspense>
    {/* <Suspense fallback={<SectionLoader />}>
      <Featured />
    </Suspense> */}
    <Suspense fallback={<SectionLoader />}>
      <Quote />
    </Suspense>
    <Suspense fallback={<SectionLoader />}>
      <Connect />
    </Suspense>
  </main>
));

MainContent.displayName = "MainContent";

export default function Home() {
  const [introOpen, setIntroOpen] = useState(true);
  const [showMain, setShowMain] = useState(false);

  const handleIntroComplete = () => {
    setIntroOpen(false);
    // Add small delay for smooth transition
    setTimeout(() => {
      setShowMain(true);
    }, 300);
  };

  return (
    <>
      <motion.div
        initial={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.3 }}
      >
        {introOpen && (
          <RoarDockIntroOverlayText
            open={introOpen}
            name="Emil Qasimov"
            stroke="#10e956"
            bg="#000"
            revealMs={6000}
            holdMs={800}
            dockMs={900}
            onDocked={handleIntroComplete}
          />
        )}
      </motion.div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: showMain ? 1 : 0 }}
        transition={{ duration: 0.5 }}
        className="w-full"
      >
        {showMain && <MainContent />}
      </motion.div>
    </>
  );
}
