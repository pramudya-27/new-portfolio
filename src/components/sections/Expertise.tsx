import { motion } from 'framer-motion';
import { expertise } from '../../data/portfolio';
import { Server, Network, Terminal } from 'lucide-react';

export const Expertise = () => {
  const icons = [Server, Network, Terminal];

  return (
    <section className="py-24 relative overflow-hidden bg-charcoal-base">
      <div className="absolute inset-0 tech-grid opacity-20 pointer-events-none"></div>
      
      <div className="container mx-auto px-6 md:px-12 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="mb-16"
        >
          <h2 className="text-3xl md:text-5xl font-bold mb-4 text-white">
            Core <span className="text-neon font-mono">Expertise Pillars</span>
          </h2>
          <div className="h-1 w-20 bg-neon rounded-full"></div>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {expertise.map((item, index) => {
            const IconComp = icons[index % icons.length];
            return (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.2 }}
                className="glass-card p-8 group hover:-translate-y-2 transition-transform duration-300 relative overflow-hidden flex flex-col justify-between"
              >
                {/* Decorative background glow */}
                <div className="absolute -right-20 -top-20 w-40 h-40 bg-neon/10 rounded-full blur-3xl group-hover:bg-neon/20 transition-colors duration-500"></div>
                
                <div>
                  <div className="flex items-center justify-between mb-6 relative z-10">
                    <div className="p-3 bg-charcoal-light rounded-xl text-neon border border-white/5 group-hover:border-neon/50 transition-colors">
                      <IconComp size={30} />
                    </div>
                    <div className="text-xs font-mono text-neon/70 px-2.5 py-1 bg-neon/10 border border-neon/30 rounded">
                      PILLAR_0{index + 1}
                    </div>
                  </div>
                  
                  <h3 className="text-2xl font-bold text-white mb-4 relative z-10">
                    {item.title}
                  </h3>
                  
                  <p className="text-gray-400 mb-8 relative z-10 min-h-[3rem] text-sm leading-relaxed">
                    {item.description}
                  </p>
                </div>
                
                <div className="relative z-10 mt-auto">
                  <div className="text-xs font-mono text-gray-400 mb-3 flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-neon"></span>
                    CORE CAPABILITIES
                  </div>
                  <div className="flex flex-wrap gap-1.5">
                    {item.tags.map((tag, i) => (
                      <span 
                        key={i} 
                        className="text-xs font-mono px-2.5 py-1 rounded bg-charcoal-light text-gray-300 border border-white/5 hover:border-neon/30 hover:text-neon cursor-default transition-colors"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
                
                {/* Bottom animated border indicator */}
                <div className="absolute bottom-0 left-0 h-1 bg-neon w-0 group-hover:w-full transition-all duration-500 ease-out"></div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
