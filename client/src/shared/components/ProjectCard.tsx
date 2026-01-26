import { motion } from "framer-motion";
import type { Project } from "../../types/projectsData";

interface ProjectCardProps {
  project: Project;
  index?: number;
}

export default function ProjectCard({ project }: ProjectCardProps) {
  return (
    <motion.div
      className="relative rounded-lg overflow-hidden bg-gradient-to-br from-emerald-900/30 to-black border border-emerald-500/20 hover:border-emerald-400/50 transition-all"
      whileHover={{ scale: 1.02 }}
      transition={{ duration: 0.3 }}
    >
      <div className="p-6">
        <h3 className="text-xl font-bold text-white mb-2">{project.title}</h3>
        <p className="text-gray-400 text-sm mb-4">{project.subtitle}</p>
        <div className="flex flex-wrap gap-2">
          {project.categories?.map((cat, i) => (
            <span
              key={i}
              className="text-xs bg-emerald-500/20 text-emerald-400 px-2 py-1 rounded"
            >
              {cat}
            </span>
          ))}
        </div>
      </div>
    </motion.div>
  );
}
