import { motion } from 'motion/react';
import { resumeData } from '../data/resume';
import { ExternalLink, Linkedin } from 'lucide-react';

export default function Posts() {
  const { posts } = resumeData as any;
  if (!posts || posts.length === 0) return null;

  return (
    <section id="posts" className="py-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto relative z-10">
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.8 }}
        className="mb-16 text-center"
      >
        <h2 className="text-4xl sm:text-5xl font-bold text-white mb-6">Featured Posts</h2>
        <div className="w-20 h-1 bg-gradient-to-r from-cyan-400 to-purple-500 rounded-full mx-auto" />
      </motion.div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {posts.map((post: any, idx: number) => (
          <motion.div
            key={idx}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: idx * 0.1, duration: 0.5 }}
            className="group relative bg-slate-900/50 border border-white/10 rounded-3xl overflow-hidden hover:border-cyan-500/50 transition-colors flex flex-col"
          >
            <div className="aspect-video overflow-hidden relative">
              <img src={post.image} alt={post.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" referrerPolicy="no-referrer" />
              <div className="absolute top-4 right-4 bg-black/50 backdrop-blur-md p-2 rounded-full">
                <Linkedin className="w-5 h-5 text-blue-400" />
              </div>
            </div>
            <div className="p-6 flex flex-col flex-grow">
              <div className="text-sm text-cyan-400 mb-2 font-mono">{post.date}</div>
              <h3 className="text-xl font-bold text-white mb-3 line-clamp-2">{post.title}</h3>
              <p className="text-slate-400 mb-6 line-clamp-3 flex-grow">{post.summary}</p>
              <a 
                href={post.url} 
                target="_blank" 
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-sm font-medium text-white bg-white/5 hover:bg-white/10 px-4 py-2 rounded-full w-fit transition-colors"
              >
                Read on LinkedIn <ExternalLink className="w-4 h-4" />
              </a>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
