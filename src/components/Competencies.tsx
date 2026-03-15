import { motion } from 'motion/react';
import { resumeData } from '../data/resume';
import { Terminal, Cpu, Target, Code, Award } from 'lucide-react';

const icons = {
  systems: Terminal,
  domain: Cpu,
  management: Target,
  programming: Code,
  topSkills: Award,
};

const titles = {
  systems: "Systems, Tools & Platforms",
  domain: "Domain Expertise",
  management: "Project Management & Data Analysis",
  programming: "Programming",
  topSkills: "Top Skills",
};

export default function Competencies() {
  const { skills } = resumeData;

  return (
    <section id="competencies" className="py-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto relative z-10">
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.8 }}
        className="mb-16 text-center"
      >
        <h2 className="text-4xl sm:text-5xl font-bold text-white mb-6">Core Competencies</h2>
        <div className="w-20 h-1 bg-gradient-to-r from-cyan-400 to-purple-500 rounded-full mx-auto" />
      </motion.div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {Object.entries(skills).map(([category, items], idx) => {
          const Icon = icons[category as keyof typeof icons] || Terminal;
          return (
            <motion.div
              key={category}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1, duration: 0.5 }}
              whileHover={{ y: -5 }}
              className="p-6 rounded-2xl bg-slate-900/50 border border-white/10 backdrop-blur-sm group hover:border-cyan-500/50 transition-colors"
            >
              <div className="flex items-center gap-4 mb-6">
                <div className="p-3 rounded-lg bg-white/5 text-cyan-400 group-hover:bg-cyan-500/20 transition-colors">
                  <Icon className="w-6 h-6" />
                </div>
                <h3 className="text-xl font-semibold text-white">{titles[category as keyof typeof titles]}</h3>
              </div>
              <div className="flex flex-wrap gap-2">
                {items.map((skill, i) => (
                  <span
                    key={i}
                    className="px-3 py-1 text-sm font-mono rounded-full bg-white/5 text-slate-300 border border-white/5 hover:border-purple-500/50 hover:text-white transition-colors cursor-default"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </motion.div>
          );
        })}
      </div>
    </section>
  );
}
