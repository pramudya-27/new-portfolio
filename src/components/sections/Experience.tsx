import { motion } from 'framer-motion';
import { experienceList } from '../../data/experience';
import { Briefcase, MapPin, Calendar, CheckCircle2 } from 'lucide-react';

export const Experience = () => {
  return (
    <section id="experience" className="py-24 relative bg-charcoal-base">
      <div className="container mx-auto px-6 md:px-12 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="mb-16 text-center"
        >
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-neon/10 text-neon font-mono text-xs mb-3 border border-neon/30">
            <Briefcase size={14} />
            PROFESSIONAL & LEARNING JOURNEY
          </div>
          <h2 className="text-3xl md:text-5xl font-bold text-white mb-4">
            Work & <span className="text-neon">Experience</span>
          </h2>
          <div className="h-1 w-20 bg-neon rounded-full mx-auto"></div>
        </motion.div>

        <div className="max-w-4xl mx-auto relative">
          {/* Vertical Timeline Bar */}
          <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-neon via-neon/40 to-transparent md:-translate-x-1/2"></div>
          
          <div className="space-y-12">
            {experienceList.map((item, index) => {
              const isEven = index % 2 === 0;
              return (
                <motion.div
                  key={item.id || index}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  className={`relative flex flex-col md:flex-row items-start ${
                    isEven ? 'md:flex-row-reverse' : ''
                  }`}
                >
                  {/* Timeline Dot */}
                  <div className="absolute left-[11px] md:left-1/2 w-3.5 h-3.5 rounded-full bg-neon shadow-[0_0_12px_rgba(57,255,20,0.9)] md:-translate-x-1/2 mt-3 border-2 border-charcoal-base z-20"></div>
                  
                  {/* Spacer for alternating desktop layout */}
                  <div className="hidden md:block w-1/2"></div>
                  
                  {/* Card Content */}
                  <div className="w-full md:w-1/2 pl-10 md:pl-0 md:px-6">
                    <div className="glass-card p-6 md:p-8 border-white/10 hover:border-neon/40 transition-all duration-300 group relative">
                      {/* Organization Header */}
                      <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                        <span className="text-xs font-mono px-2.5 py-1 bg-neon/10 text-neon rounded border border-neon/30 font-medium">
                          {item.type}
                        </span>
                        <div className="flex items-center gap-3 text-xs text-gray-400 font-mono">
                          <span className="flex items-center gap-1">
                            <Calendar size={12} className="text-neon" />
                            {item.period}
                          </span>
                          <span className="flex items-center gap-1">
                            <MapPin size={12} className="text-neon" />
                            {item.location}
                          </span>
                        </div>
                      </div>

                      <h3 className="text-xl font-bold text-white mb-1 group-hover:text-neon transition-colors">
                        {item.position}
                      </h3>
                      
                      <p className="text-neon/90 font-medium text-sm mb-4">
                        {item.organization}
                      </p>

                      {/* Responsibilities */}
                      <ul className="space-y-2 mb-6">
                        {item.description.map((desc, i) => (
                          <li key={i} className="flex items-start gap-2.5 text-xs md:text-sm text-gray-300 leading-relaxed">
                            <CheckCircle2 size={15} className="text-neon shrink-0 mt-0.5" />
                            <span>{desc}</span>
                          </li>
                        ))}
                      </ul>

                      {/* Tech Tags */}
                      <div className="flex flex-wrap gap-1.5 pt-4 border-t border-white/5">
                        {item.technologies.map((tech, i) => (
                          <span
                            key={i}
                            className="text-[11px] font-mono px-2 py-0.5 rounded bg-charcoal-light text-gray-400 border border-white/5"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                    </div>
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
