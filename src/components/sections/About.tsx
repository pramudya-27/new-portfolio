import { motion } from 'framer-motion';
import { profile } from '../../data/profile';
import { Code2, Server, Cpu, Settings } from 'lucide-react';

export const About = () => {
  const icons = [Code2, Server, Cpu, Settings];

  return (
    <section id="about" className="py-24 relative">
      <div className="container mx-auto px-6 md:px-12 relative z-10">
        <div className="max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="mb-12 text-center md:text-left"
          >
            <h2 className="text-3xl md:text-5xl font-bold mb-6 text-white">
              {profile.aboutTitle}
            </h2>
            <div className="space-y-4 text-gray-400 text-base md:text-lg leading-relaxed max-w-3xl">
              {profile.aboutDescription.split('\n\n').map((paragraph, idx) => (
                <p key={idx}>{paragraph}</p>
              ))}
            </div>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            {profile.summaryCards.map((card, index) => {
              const IconComponent = icons[index % icons.length];
              return (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  className="glass-card p-6 border-white/5 hover:border-neon/30 group flex flex-col justify-between"
                >
                  <div>
                    <div className="w-12 h-12 rounded-lg bg-charcoal-light flex items-center justify-center mb-4 text-neon group-hover:scale-110 transition-transform duration-300 border border-white/5">
                      <IconComponent size={24} />
                    </div>
                    <h3 className="text-white font-bold text-base mb-2 leading-tight group-hover:text-neon transition-colors">
                      {card.title}
                    </h3>
                    <p className="text-xs text-gray-400 leading-relaxed">
                      {card.description}
                    </p>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};
