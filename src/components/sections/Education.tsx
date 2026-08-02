import { motion } from 'framer-motion';
import { educationList } from '../../data/education';
import { GraduationCap, MapPin, Calendar, BookOpen } from 'lucide-react';

export const Education = () => {
  return (
    <section id="education" className="py-16 relative bg-charcoal-base/50">
      <div className="container mx-auto px-6 md:px-12 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="mb-12"
        >
          <div className="flex items-center gap-3 mb-2">
            <GraduationCap className="text-neon" size={28} />
            <h2 className="text-3xl md:text-4xl font-bold text-white">
              Education & <span className="text-neon">Academic Background</span>
            </h2>
          </div>
          <div className="h-1 w-20 bg-neon rounded-full"></div>
        </motion.div>

        <div className="max-w-4xl mx-auto space-y-6">
          {educationList.map((edu, idx) => {
            const isUndergrad = edu.id === 'edu-itpln';
            return (
              <motion.div
                key={edu.id || idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                className="glass-card p-6 md:p-8 border-white/10 hover:border-neon/40 relative overflow-hidden group"
              >
                <div className="absolute top-0 right-0 p-6 opacity-10 group-hover:opacity-20 transition-opacity text-neon">
                  <GraduationCap size={120} />
                </div>

                <div className="relative z-10">
                  <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-4">
                    <div>
                      <span className="text-xs font-mono text-neon bg-neon/10 border border-neon/30 px-3 py-1 rounded-full uppercase tracking-wider">
                        {isUndergrad ? 'Undergraduate Degree' : 'Vocational High School'}
                      </span>
                      <h3 className="text-2xl font-bold text-white mt-3 group-hover:text-neon transition-colors">
                        {edu.institution}
                      </h3>
                      <p className="text-base md:text-lg font-medium text-gray-300">
                        {edu.degree}
                      </p>
                    </div>
                    
                    <div className="flex flex-col md:items-end gap-1.5 text-sm text-gray-400 font-mono">
                      <div className="flex items-center gap-2">
                        <Calendar size={14} className="text-neon" />
                        <span>{edu.period}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <MapPin size={14} className="text-neon" />
                        <span>{edu.location}</span>
                      </div>
                    </div>
                  </div>

                  <div className="mt-4 pt-4 border-t border-white/5 flex items-start gap-3">
                    <BookOpen size={18} className="text-neon shrink-0 mt-1" />
                    <p className="text-gray-400 text-sm leading-relaxed">
                      {edu.description}
                    </p>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
