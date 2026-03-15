import { motion } from 'motion/react';
import { resumeData } from '../data/resume';
import { Trophy, Calendar } from 'lucide-react';

export default function Awards() {
  const { awards } = resumeData;

  return (
    <section id="awards" className="py-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto relative z-10">
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.8 }}
        className="mb-16 text-center"
      >
        <h2 className="text-4xl sm:text-5xl font-bold text-white mb-6">Awards & Recognition</h2>
        <div className="w-20 h-1 bg-gradient-to-r from-cyan-400 to-purple-500 rounded-full mx-auto" />
      </motion.div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {awards.map((award, idx) => (
          <motion.div
            key={idx}
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ delay: idx * 0.2, duration: 0.5 }}
            whileHover={{ y: -10, rotateX: 5, rotateY: 5 }}
            className="group perspective-1000"
          >
            <div className="relative p-8 rounded-3xl bg-gradient-to-br from-slate-900/80 to-slate-950/80 border border-white/10 backdrop-blur-xl shadow-2xl overflow-hidden transition-all duration-500 group-hover:border-yellow-500/50 group-hover:shadow-yellow-500/20">
              {/* Glow effect */}
              <div className="absolute inset-0 bg-gradient-to-br from-yellow-500/0 via-yellow-500/5 to-yellow-500/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              
              <div className="relative z-10">
                <div className={`w-16 h-16 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-500 overflow-hidden ${award.logo ? 'bg-white p-1' : 'bg-yellow-500/10'}`}>
                  {award.logo ? (
                    <img src={award.logo} alt={`${award.issuer} logo`} className="w-full h-full object-contain" referrerPolicy="no-referrer" />
                  ) : (
                    <Trophy className="w-8 h-8 text-yellow-500" />
                  )}
                </div>
                
                <h3 className="text-2xl font-bold text-white mb-2">{award.title}</h3>
                <p className="text-cyan-300 font-medium mb-4">{award.issuer}</p>
                
                <p className="text-slate-300 leading-relaxed mb-6">
                  {award.description}
                </p>
                
                <div className="flex items-center gap-2 text-slate-400 font-mono text-sm">
                  <Calendar className="w-4 h-4" />
                  <span>{award.date}</span>
                </div>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
