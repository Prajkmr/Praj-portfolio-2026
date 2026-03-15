import { motion } from 'motion/react';
import { resumeData } from '../data/resume';
import { Briefcase, Calendar, MapPin } from 'lucide-react';

export default function Experience() {
  const { experience } = resumeData;

  return (
    <section id="experience" className="py-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto relative z-10">
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.8 }}
        className="mb-16 text-center"
      >
        <h2 className="text-4xl sm:text-5xl font-bold text-white mb-6">Experience</h2>
        <div className="w-20 h-1 bg-gradient-to-r from-cyan-400 to-purple-500 rounded-full mx-auto" />
      </motion.div>

      <div className="relative border-l border-slate-800 ml-4 md:ml-8">
        {experience.map((job, jobIdx) => (
          <div key={jobIdx} className="mb-16 relative">
            <div className="absolute w-4 h-4 bg-cyan-500 rounded-full -left-[9px] top-1 shadow-[0_0_10px_rgba(34,211,238,0.8)]" />
            <div className="pl-8 md:pl-12">
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
                className="flex flex-col sm:flex-row sm:items-center justify-between mb-4 gap-4"
              >
                <div className="flex items-center gap-4">
                  <div className={`w-14 h-14 rounded-xl flex items-center justify-center border border-white/10 overflow-hidden relative group p-1 ${job.company === 'NXP Semiconductors' ? 'bg-white' : 'bg-slate-800'}`}>
                    {job.logo ? (
                      <img 
                        src={job.logo} 
                        alt={`${job.company} logo`} 
                        className={`w-full h-full object-contain ${job.company === 'NXP Semiconductors' ? 'scale-[1.7]' : 'scale-110'}`} 
                        referrerPolicy="no-referrer" 
                      />
                    ) : (
                      <>
                        <div className="absolute inset-0 bg-slate-700 animate-pulse" />
                        <span className="relative z-10 text-[10px] font-mono text-slate-400 text-center leading-tight">LOGO<br/>{job.company.substring(0,3).toUpperCase()}</span>
                      </>
                    )}
                  </div>
                  <div>
                    <h3 className="text-2xl font-bold text-white">{job.company}</h3>
                    <div className="flex items-center gap-2 text-slate-400 text-sm mt-1">
                      <MapPin className="w-4 h-4" />
                      <span>{job.location}</span>
                    </div>
                  </div>
                </div>
              </motion.div>

              <div className="space-y-8 mt-6">
                {job.roles.map((role, roleIdx) => (
                  <motion.div
                    key={roleIdx}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: roleIdx * 0.2, duration: 0.5 }}
                    className="relative bg-slate-900/40 border border-white/5 rounded-2xl p-6 hover:border-cyan-500/30 transition-colors"
                  >
                    <div className="flex flex-col md:flex-row md:items-center justify-between mb-4 gap-2">
                      <h4 className="text-xl font-semibold text-cyan-300">{role.title}</h4>
                      <div className="flex items-center gap-2 text-slate-400 text-sm font-mono bg-white/5 px-3 py-1 rounded-full w-fit">
                        <Calendar className="w-4 h-4" />
                        <span>{role.dates}</span>
                      </div>
                    </div>
                    {role.description && (
                      <p className="text-slate-300 italic mb-4">{role.description}</p>
                    )}
                    {role.bullets.length > 0 && (
                      <ul className="space-y-3 text-slate-300">
                        {role.bullets.map((bullet, bIdx) => {
                          // Highlight metrics (numbers and percentages)
                          const highlightedText = bullet.replace(/(\d+%|\$\d+[M|K]?|\d+ subjects|\d+ years?)/g, '<span class="text-cyan-400 font-bold">$1</span>');
                          return (
                            <li key={bIdx} className="flex items-start gap-3">
                              <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-purple-500 shrink-0" />
                              <span dangerouslySetInnerHTML={{ __html: highlightedText }} />
                            </li>
                          );
                        })}
                      </ul>
                    )}
                  </motion.div>
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
