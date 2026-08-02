import { motion } from 'framer-motion';
import { Settings, Layers, Code2, Shield, Lock, Workflow as WorkflowIcon, Monitor } from 'lucide-react';

export const Workflow = () => {
  const workflowSteps = [
    { step: "Plan", description: "Define requirements and architecture", icon: Settings },
    { step: "Design", description: "Build modular backend services", icon: Layers },
    { step: "Build", description: "Integrate databases or AI models", icon: Code2 },
    { step: "Test", description: "Test API and system behavior", icon: Shield },
    { step: "Containerize", description: "Package services using containers", icon: Lock },
    { step: "Deploy", description: "Automate deployment workflows", icon: WorkflowIcon },
    { step: "Monitor", description: "Observe logs, metrics, and application health", icon: Monitor }
  ];

  return (
    <section className="py-24 relative bg-charcoal-base overflow-hidden">
      <div className="absolute inset-0 tech-grid opacity-10 pointer-events-none"></div>
      
      <div className="container mx-auto px-6 md:px-12 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="mb-16 text-center"
        >
          <h2 className="text-3xl md:text-5xl font-bold mb-4 text-white">
            Engineering <span className="text-neon">Workflow</span>
          </h2>
          <div className="h-1 w-20 bg-neon rounded-full mx-auto mb-4"></div>
          <p className="text-gray-400 max-w-2xl mx-auto text-sm md:text-base">
            My systematic approach to building reliable systems from concept to deployment.
          </p>
        </motion.div>

        <div className="relative max-w-5xl mx-auto">
          {/* Connecting Line */}
          <div className="hidden lg:block absolute top-1/2 left-0 w-full h-0.5 bg-white/10 -translate-y-1/2 z-0">
            <motion.div
              initial={{ scaleX: 0 }}
              whileInView={{ scaleX: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 1.5, ease: "easeInOut" }}
              className="h-full bg-neon origin-left shadow-[0_0_10px_rgba(57,255,20,0.5)]"
            ></motion.div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-7 gap-6 lg:gap-4 relative z-10">
            {workflowSteps.map((item, index) => {
              const IconComp = item.icon;
              return (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.15 }}
                  className="flex flex-col items-center text-center group"
                >
                  <div className="w-16 h-16 rounded-2xl bg-charcoal-card border border-white/10 flex items-center justify-center mb-4 group-hover:border-neon group-hover:shadow-[0_0_15px_rgba(57,255,20,0.2)] transition-all duration-300 relative">
                    <div className="absolute inset-0 bg-neon/5 opacity-0 group-hover:opacity-100 rounded-2xl transition-opacity"></div>
                    <IconComp size={26} className="text-gray-400 group-hover:text-neon transition-colors" />
                  </div>
                  <h4 className="text-white font-bold mb-2 group-hover:text-neon transition-colors text-sm">{item.step}</h4>
                  <p className="text-xs text-gray-500 leading-relaxed">{item.description}</p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};
