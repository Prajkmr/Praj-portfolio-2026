import { motion } from 'motion/react';
import { resumeData } from '../data/resume';
import { Users, Calendar } from 'lucide-react';

export default function Extracurricular() {
  const { extracurricular } = resumeData;

  return (
    <section id="extracurricular" className="py-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto relative z-10">
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.8 }}
        className="mb-16 text-center"
      >
        <h2 className="text-4xl sm:text-5xl font-bold text-white mb-6">Extracurricular</h2>
        <div className="w-20 h-1 bg-gradient-to-r from-cyan-400 to-purple-500 rounded-full mx-auto" />
      </motion.div>

      <div className="space-y-8">
        {extracurricular.map((activity, idx) => (
          <motion.div
            key={idx}
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ delay: idx * 0.2, duration: 0.5 }}
            className="p-8 rounded-3xl bg-slate-900/50 border border-white/10 backdrop-blur-md hover:border-cyan-500/50 transition-colors"
          >
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6">
              <div className="flex items-center gap-4">
                <div className={`w-14 h-14 rounded-xl flex items-center justify-center overflow-hidden shrink-0 ${activity.logo ? 'bg-white p-1' : 'bg-cyan-500/10 text-cyan-400 p-3'}`}>
                  {activity.logo ? (
                    <img src={activity.logo} alt={`${activity.organization} logo`} className="w-full h-full object-contain" referrerPolicy="no-referrer" />
                  ) : (
                    <Users className="w-full h-full" />
                  )}
                </div>
                <div>
                  <h3 className="text-2xl font-bold text-white">{activity.role}</h3>
                  <p className="text-lg text-purple-400 font-medium">{activity.organization}</p>
                </div>
              </div>
              <div className="flex items-center gap-2 text-slate-400 font-mono text-sm bg-white/5 px-4 py-2 rounded-full w-fit">
                <Calendar className="w-4 h-4" />
                <span>{activity.dates}</span>
              </div>
            </div>

            <ul className="space-y-3 text-slate-300 ml-2 md:ml-16">
              {activity.bullets.map((bullet, bIdx) => (
                <li key={bIdx} className="flex items-start gap-3">
                  <span className="mt-2 w-1.5 h-1.5 rounded-full bg-cyan-500 shrink-0" />
                  <span>{bullet}</span>
                </li>
              ))}
            </ul>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
