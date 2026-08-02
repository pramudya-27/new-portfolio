import { motion } from 'framer-motion';
import { certificationsList } from '../../data/certifications';
import { Award, ShieldCheck, ExternalLink, CheckCircle } from 'lucide-react';

export const Certifications = () => {
  return (
    <section id="certifications" className="py-24 relative overflow-hidden bg-charcoal-base/50">
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-neon/5 rounded-full blur-[120px] pointer-events-none"></div>
      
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
              <Award size={14} />
              VERIFIED CREDENTIALS
            </div>
            <h2 className="text-3xl md:text-5xl font-bold text-white mb-4">
              Licenses & <span className="text-neon">Certifications</span>
            </h2>
            <p className="text-gray-400 max-w-2xl text-sm md:text-base">
              Industry badges, specialized learning paths, and technical certifications earned throughout my studies.
            </p>
          </div>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
          {certificationsList.map((cert, index) => (
            <motion.div
              key={cert.id || index}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: index * 0.08 }}
              className="glass-card p-6 flex flex-col h-full border border-white/10 hover:border-neon/50 transition-all duration-300 group"
            >
              <div className="flex justify-between items-start mb-4">
                <div className="w-10 h-10 rounded-lg bg-charcoal-light flex items-center justify-center text-neon group-hover:scale-110 transition-transform duration-300 border border-white/5">
                  <ShieldCheck size={22} />
                </div>
                {cert.category && (
                  <span className="text-[10px] font-mono text-neon bg-neon/10 border border-neon/20 px-2 py-0.5 rounded">
                    {cert.category}
                  </span>
                )}
              </div>
              
              <h3 className="text-base font-bold text-white mb-2 leading-snug group-hover:text-neon transition-colors">
                {cert.title}
              </h3>
              
              <p className="text-xs text-gray-400 font-mono mb-4">
                Issuer: <span className="text-gray-300">{cert.issuer}</span>
              </p>

              <div className="mt-auto pt-4 border-t border-white/5 flex items-center justify-between">
                {cert.verificationUrl ? (
                  <a
                    href={cert.verificationUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-xs font-mono text-neon hover:underline flex items-center gap-1"
                  >
                    Verify Credential <ExternalLink size={12} />
                  </a>
                ) : (
                  <span className="text-[11px] font-mono text-gray-500 flex items-center gap-1">
                    <CheckCircle size={12} className="text-neon/70" />
                    Credential available upon request
                  </span>
                )}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
