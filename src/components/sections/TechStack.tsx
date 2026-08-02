import { motion } from 'framer-motion';
import { skillCategories } from '../../data/skills';
import { Server, Database, Cpu, Cloud, Network, Layout } from 'lucide-react';

export const TechStack = () => {
  const categoryIcons = [Server, Database, Cpu, Cloud, Network, Layout];

  return (
    <section id="expertise" className="py-24 relative bg-charcoal-base">
      <div className="container mx-auto px-6 md:px-12 relative z-10">
        
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="mb-16 text-center md:text-left flex flex-col md:flex-row md:items-end justify-between gap-6"
        >
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-neon/10 text-neon font-mono text-xs mb-3 border border-neon/30">
              <Cpu size={14} />
              TECHNICAL COMPETENCIES
            </div>
            <h2 className="text-3xl md:text-5xl font-bold text-white mb-4">
              Skills & <span className="text-neon">Technology Stack</span>
            </h2>
            <p className="text-gray-400 max-w-2xl text-sm md:text-base">
              Core technologies, databases, frameworks, and infrastructure tools utilized across my academic and project engineering work.
            </p>
          </div>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {skillCategories.map((group, index) => {
            const IconComp = categoryIcons[index % categoryIcons.length];
            return (
              <motion.div
                key={group.title}
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="glass-card p-6 border border-white/10 hover:border-neon/40 transition-all duration-300 group"
              >
                <div className="flex items-center gap-3.5 mb-6 pb-4 border-b border-white/10">
                  <div className="p-2.5 bg-charcoal-light rounded-lg text-neon group-hover:bg-neon/10 transition-colors border border-white/5">
                    <IconComp size={22} />
                  </div>
                  <h3 className="text-base font-bold font-mono text-white group-hover:text-neon transition-colors tracking-wide">
                    {group.title}
                  </h3>
                </div>
                
                <div className="flex flex-wrap gap-2">
                  {group.skills.map((skill, i) => (
                    <span
                      key={i}
                      className="px-3 py-1.5 text-xs font-mono rounded bg-charcoal-light text-gray-300 border border-white/5 hover:border-neon/50 hover:text-neon hover:bg-neon/5 transition-all cursor-default flex items-center gap-1.5"
                    >
                      <span className="w-1 h-1 rounded-full bg-neon/70"></span>
                      {skill}
                    </span>
                  ))}
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
