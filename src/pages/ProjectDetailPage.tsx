import { useParams, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { projectsList } from '../data/projects';
import { ArrowLeft, Code, ExternalLink, Server, Cpu, Check, Terminal, Layers, BookOpen } from 'lucide-react';

export const ProjectDetailPage = () => {
  const { id } = useParams<{ id: string }>();
  const project = projectsList.find((p) => p.id === id);

  if (!project) {
    return (
      <div className="pt-32 pb-24 min-h-screen bg-charcoal-base flex items-center justify-center">
        <div className="text-center glass-card p-12 max-w-lg mx-auto border-white/10">
          <Layers className="text-neon mx-auto mb-4" size={48} />
          <h2 className="text-2xl font-bold text-white mb-2">Project Not Found</h2>
          <p className="text-gray-400 text-sm mb-6">The requested project ID "{id}" does not exist in our repositories.</p>
          <Link
            to="/projects"
            className="px-6 py-3 bg-neon text-charcoal-base font-bold text-sm rounded-lg hover:bg-white transition-colors"
          >
            Back to Projects Archive
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="pt-28 pb-24 min-h-screen bg-charcoal-base">
      <div className="container mx-auto px-6 md:px-12">
        
        {/* Navigation back */}
        <div className="flex flex-wrap items-center gap-4 mb-8">
          <Link
            to="/projects"
            className="inline-flex items-center gap-2 text-xs font-mono text-gray-400 hover:text-neon transition-colors bg-charcoal-card border border-white/10 px-4 py-2 rounded-lg"
          >
            <ArrowLeft size={16} />
            Back to All Projects Archive
          </Link>

          <Link
            to="/"
            className="inline-flex items-center gap-2 text-xs font-mono text-gray-500 hover:text-white transition-colors"
          >
            Home Landing
          </Link>
        </div>

        {/* Project Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="glass-card p-8 md:p-12 border-neon/30 shadow-[0_0_30px_rgba(57,255,20,0.08)] mb-12 relative overflow-hidden"
        >
          <div className="flex flex-wrap items-center gap-2 mb-4">
            <span className="text-xs font-mono text-neon border border-neon/30 px-3 py-1 rounded bg-neon/10 font-medium">
              {project.category}
            </span>
            {project.secondaryCategories?.map((sec) => (
              <span
                key={sec}
                className="text-xs font-mono text-gray-300 border border-white/10 px-3 py-1 rounded bg-charcoal-light"
              >
                {sec}
              </span>
            ))}
            <span className="text-xs font-mono text-gray-300 border border-white/10 px-3 py-1 rounded bg-charcoal-light">
              {project.projectType}
            </span>
          </div>

          <h1 className="text-3xl md:text-5xl font-extrabold text-white mb-2 leading-tight">
            {project.title}
          </h1>

          {project.subtitle && (
            <p className="text-base md:text-lg font-mono text-neon mb-6">
              {project.subtitle}
            </p>
          )}

          <p className="text-gray-300 text-base md:text-lg leading-relaxed max-w-4xl mb-8">
            {project.detailedDescription || project.description}
          </p>

          {/* Action Links */}
          <div className="flex flex-wrap items-center gap-4 pt-6 border-t border-white/10">
            {project.githubUrl && (
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="px-6 py-3 bg-neon text-charcoal-base font-bold rounded-lg hover:bg-white transition-colors flex items-center gap-2 text-sm shadow-[0_0_20px_rgba(57,255,20,0.3)]"
              >
                <Code size={18} />
                Open Repository on GitHub
              </a>
            )}
            {project.caseStudyUrl && (
              <a
                href={project.caseStudyUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="px-6 py-3 border border-neon/50 text-neon hover:bg-neon hover:text-charcoal-base font-bold rounded-lg transition-colors flex items-center gap-2 text-sm shadow-[0_0_15px_rgba(57,255,20,0.15)]"
              >
                <BookOpen size={18} />
                Read Notion Case Study & Guide
              </a>
            )}
            {project.liveDemoUrl && (
              <a
                href={project.liveDemoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="px-6 py-3 border border-neon text-neon hover:bg-neon/10 font-bold rounded-lg transition-colors flex items-center gap-2 text-sm"
              >
                <ExternalLink size={18} />
                Launch Live Demo Application
              </a>
            )}
            {project.additionalLinks?.map((link, idx) => (
              <a
                key={idx}
                href={link.url}
                target="_blank"
                rel="noopener noreferrer"
                className="px-5 py-3 border border-white/15 bg-charcoal-light text-gray-200 hover:border-neon hover:text-neon font-bold rounded-lg transition-colors flex items-center gap-2 text-sm"
              >
                {link.type === 'docs' ? <Terminal size={17} /> : <ExternalLink size={17} />}
                {link.label}
              </a>
            ))}
          </div>
        </motion.div>

        {/* Detailed Grid Breakdown */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          
          {/* Key Features */}
          <div className="lg:col-span-2 space-y-8">
            {project.mainFeatures && project.mainFeatures.length > 0 && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.1 }}
                className="glass-card p-8 border-white/10"
              >
                <div className="flex items-center gap-3 mb-6 pb-4 border-b border-white/10">
                  <div className="p-2.5 rounded-lg bg-neon/10 text-neon border border-neon/30">
                    <Server size={22} />
                  </div>
                  <h2 className="text-xl font-bold text-white font-mono">
                    Key Features & Capabilities
                  </h2>
                </div>

                <ul className="space-y-3">
                  {project.mainFeatures.map((feature, idx) => (
                    <li key={idx} className="flex items-start gap-3 text-sm text-gray-300 leading-relaxed">
                      <div className="p-1 rounded bg-neon/10 text-neon shrink-0 mt-0.5">
                        <Check size={14} />
                      </div>
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
              </motion.div>
            )}

            {/* Overview / Challenge summary */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="glass-card p-8 border-white/10"
            >
              <div className="flex items-center gap-3 mb-4 pb-3 border-b border-white/10">
                <div className="p-2 rounded-lg bg-neon/10 text-neon">
                  <Terminal size={20} />
                </div>
                <h3 className="text-lg font-bold text-white font-mono">
                  Engineering Scope
                </h3>
              </div>
              <p className="text-gray-300 text-sm leading-relaxed">
                This project was developed adhering to clear engineering constraints, modular architecture patterns, structured database design, and reproducible deployment practices.
              </p>
            </motion.div>
          </div>

          {/* Right Sidebar: Tech Stack & Engineering Focus */}
          <div className="space-y-8">
            
            {/* Tech Stack */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.15 }}
              className="glass-card p-6 border-white/10"
            >
              <h3 className="text-sm font-mono text-gray-400 uppercase tracking-wider mb-4 pb-2 border-b border-white/10 flex items-center gap-2">
                <Code size={16} className="text-neon" />
                Technology Stack
              </h3>
              <div className="flex flex-wrap gap-2">
                {project.techStack.map((tech, i) => (
                  <span
                    key={i}
                    className="text-xs font-mono px-3 py-1 rounded bg-charcoal-light text-gray-200 border border-white/10 flex items-center gap-1.5"
                  >
                    <span className="w-1.5 h-1.5 rounded-full bg-neon"></span>
                    {tech}
                  </span>
                ))}
              </div>
            </motion.div>

            {/* Engineering Focus */}
            {project.engineeringFocus && project.engineeringFocus.length > 0 && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.25 }}
                className="glass-card p-6 border-white/10"
              >
                <h3 className="text-sm font-mono text-gray-400 uppercase tracking-wider mb-4 pb-2 border-b border-white/10 flex items-center gap-2">
                  <Cpu size={16} className="text-neon" />
                  Engineering Focus
                </h3>
                <div className="flex flex-wrap gap-2">
                  {project.engineeringFocus.map((focus, i) => (
                    <span
                      key={i}
                      className="text-xs font-mono px-2.5 py-1 rounded bg-neon/10 text-neon border border-neon/30"
                    >
                      {focus}
                    </span>
                  ))}
                </div>
              </motion.div>
            )}

          </div>

        </div>

      </div>
    </div>
  );
};
