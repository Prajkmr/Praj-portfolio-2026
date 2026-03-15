import { motion } from 'motion/react';
import { resumeData } from '../data/resume';
import { GraduationCap, Calendar, Award } from 'lucide-react';

export default function Education() {
  const { education } = resumeData;

  return (
    <section id="education" className="py-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto relative z-10">
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.8 }}
        className="mb-16 text-center"
      >
        <h2 className="text-4xl sm:text-5xl font-bold text-white mb-6">Education</h2>
        <div className="w-20 h-1 bg-gradient-to-r from-cyan-400 to-purple-500 rounded-full mx-auto" />
      </motion.div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {education.map((edu, idx) => (
          <motion.div
            key={idx}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: idx * 0.2, duration: 0.5 }}
            whileHover={{ y: -5 }}
            className="p-8 rounded-3xl bg-slate-900/50 border border-white/10 backdrop-blur-md group hover:border-purple-500/50 transition-all relative overflow-hidden"
          >
            <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-bl from-purple-500/10 to-transparent rounded-bl-full" />
            
            <div className="flex items-start gap-4 mb-6 relative z-10">
              <div className="w-16 h-16 rounded-2xl bg-white flex items-center justify-center p-2 shrink-0 overflow-hidden shadow-lg">
                {edu.logo ? (
                  <img src={edu.logo} alt={`${edu.institution} logo`} className={`w-full h-full object-contain ${edu.institution.includes('Technische Universität Hamburg') ? 'scale-[1.4]' : ''}`} referrerPolicy="no-referrer" />
                ) : (
                  <GraduationCap className="w-8 h-8 text-slate-800" />
                )}
              </div>
              <div>
                <h3 className="text-2xl font-bold text-white mb-2 leading-tight">{edu.degree}</h3>
                <p className="text-lg text-cyan-300 font-medium">{edu.institution}</p>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mt-8 pt-6 border-t border-white/10 relative z-10">
              <div className="flex items-center gap-2 text-slate-400 font-mono text-sm">
                <Calendar className="w-4 h-4" />
                <span>{edu.dates}</span>
              </div>
              {edu.score && (
                <div className="flex items-center gap-2 text-white font-bold bg-white/10 px-4 py-2 rounded-full">
                  <Award className="w-4 h-4 text-yellow-400" />
                  <span>{edu.score}</span>
                </div>
              )}
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
