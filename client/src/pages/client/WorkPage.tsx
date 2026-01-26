import { useMemo, useState } from "react";
import { motion } from "framer-motion";
import { CATEGORIES, PROJECTS, type Project } from "../../types/projectsData";
import HeroParallax from "../../shared/components/HeroParallax";
import ProjectCard from "../../shared/components/ProjectCard";

export default function WorkPage() {
  const [active, setActive] = useState<string>("All");

  const filtered = useMemo<Project[]>(() => {
    if (active === "All") return PROJECTS;
    return PROJECTS.filter(p => p.categories.includes(active));
  }, [active]);

  const container = {
    hidden: {},
    show: { transition: { staggerChildren: 0.08 } },
  };

  return (
    <>
      <HeroParallax
        title="All Works"
        subtitle="Problem · Solution · Outcome ilə qısa case-lər"
        image="https://images.unsplash.com/photo-1526379095098-d400fd0bf935?q=80&w=1600&auto=format&fit=crop"
      />

      <section className="max-w-6xl mx-auto px-4 pt-12">
        {/* Filter bar */}
        <div className="flex flex-wrap gap-2">
          {["All", ...CATEGORIES].map(cat => (
            <button
              key={cat}
              onClick={() => setActive(cat)}
              className={`px-3 py-1.5 rounded-full text-sm border 
                ${active === cat ? "bg-white text-black border-white" : "border-white/15 text-neutral-300 hover:text-white"}`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Grid */}
        <motion.div
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.15 }}
          className="grid sm:grid-cols-2 md:grid-cols-3 gap-6 mt-6"
        >
          {filtered.map((p) => (
            <ProjectCard key={p.id} project={p} />
          ))}
        </motion.div>
      </section>
    </>
  );
}
