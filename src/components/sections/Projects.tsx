import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { projectsList } from '../../data/projects';
import type { ProjectItem, ProjectCategory } from '../../types';
import { Code, ExternalLink, Activity, Layers, Server, Cpu, X, ChevronRight, Check } from 'lucide-react';

export const Projects = () => {
  const [activeCategory, setActiveCategory] = useState<ProjectCategory>('All');
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);

  const categories: ProjectCategory[] = [
    'All',
    'Backend',
    'Artificial Intelligence',
    'DevOps',
    'Networking',
    'IoT',
    'Mobile',
    'Data Engineering'
  ];

  const matchesCategory = (project: ProjectItem, cat: ProjectCategory) =>
    cat === 'All' || project.category === cat || Boolean(project.secondaryCategories?.includes(cat));

  // Filter projects by category
  const filteredProjects = projectsList.filter((project) => matchesCategory(project, activeCategory));

  const featuredProjects = filteredProjects.filter((p) => p.isFeatured);
  const moreProjects = filteredProjects.filter((p) => !p.isFeatured);

  return (
    <section id="projects" className="py-24 relative bg-charcoal-base">
      <div className="container mx-auto px-6 md:px-12 relative z-10">
        
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="mb-12 text-center md:text-left flex flex-col md:flex-row md:items-end justify-between gap-6"
        >
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-neon/10 text-neon font-mono text-xs mb-3 border border-neon/30">
              <Layers size={14} />
              SYSTEM ARCHITECTURES & REPOSITORIES
            </div>
            <h2 className="text-3xl md:text-5xl font-bold text-white mb-4">
              Featured & <span className="text-neon">Technical Projects</span>
            </h2>
            <p className="text-gray-400 max-w-2xl text-sm md:text-base">
              A curated collection of backend APIs, AI computer vision systems, IoT monitoring networks, microservices, and DevOps automation pipelines.
            </p>
          </div>
        </motion.div>

        {/* Category Filters */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.4 }}
          className="flex flex-wrap gap-2 mb-12"
        >
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-4 py-2 text-xs md:text-sm font-medium rounded-lg transition-all duration-300 border ${
                activeCategory === cat
                  ? 'bg-neon text-charcoal-base border-neon shadow-[0_0_15px_rgba(57,255,20,0.3)] font-bold'
                  : 'bg-charcoal-card text-gray-400 border-white/5 hover:border-neon/30 hover:text-white'
              }`}
            >
              {cat}
            </button>
          ))}
        </motion.div>

        {/* FEATURED PROJECTS GRID */}
        {featuredProjects.length > 0 && (
          <div className="mb-16">
            <div className="flex items-center gap-3 mb-6">
              <span className="w-3 h-3 rounded-full bg-neon animate-pulse"></span>
              <h3 className="text-xl md:text-2xl font-bold text-white font-mono">
                // FEATURED PROJECTS
              </h3>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              {featuredProjects.map((project, index) => {
                const isTopTwo = project.id === 'nyawitai' || project.id === 'iot-air-quality';
                return (
                  <motion.div
                    key={project.id}
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: index * 0.1 }}
                    className={`glass-card flex flex-col h-full border-white/10 hover:border-neon/50 group overflow-hidden transition-all duration-300 ${
                      isTopTwo ? 'shadow-[0_0_25px_rgba(57,255,20,0.08)] border-neon/30' : ''
                    }`}
                  >
                    <div className="p-6 md:p-8 flex-grow flex flex-col justify-between">
                      <div>
                        {/* Header Badge */}
                        <div className="flex justify-between items-start mb-4 gap-2">
                          <div className="flex flex-wrap items-center gap-2">
                            <span className="text-xs font-mono text-neon border border-neon/30 px-2.5 py-0.5 rounded bg-neon/10 font-medium">
                              {project.category}
                            </span>
                            <span className="text-xs font-mono text-gray-400 border border-white/5 px-2.5 py-0.5 rounded bg-charcoal-light">
                              {project.projectType}
                            </span>
                          </div>
                        </div>

                        {/* Title & Subtitle */}
                        <h4 className="text-2xl font-bold text-white mb-1 group-hover:text-neon transition-colors">
                          {project.title}
                        </h4>
                        {project.subtitle && (
                          <p className="text-xs font-mono text-neon/80 mb-3">
                            {project.subtitle}
                          </p>
                        )}
                        
                        {/* Summary Description */}
                        <p className="text-gray-300 text-sm mb-6 leading-relaxed">
                          {project.description}
                        </p>
                      </div>

                      {/* Action Links & Modal Trigger */}
                      <div className="pt-4 border-t border-white/5 flex flex-wrap items-center justify-between gap-4 mt-auto">
                        <div className="flex items-center gap-3">
                          {project.githubUrl && (
                            <a
                              href={project.githubUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="text-xs font-mono text-gray-300 hover:text-neon flex items-center gap-1.5 px-3 py-1.5 rounded bg-charcoal-light border border-white/5 hover:border-neon/40 transition-colors"
                            >
                              <Code size={14} />
                              Repository
                            </a>
                          )}
                          {project.liveDemoUrl && (
                            <a
                              href={project.liveDemoUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="text-xs font-mono text-neon hover:text-white flex items-center gap-1.5 px-3 py-1.5 rounded bg-neon/10 border border-neon/30 hover:border-neon transition-colors"
                            >
                              <ExternalLink size={14} />
                              Live Demo
                            </a>
                          )}
                        </div>

                        <button
                          onClick={() => setSelectedProject(project)}
                          className="text-xs font-bold text-white hover:text-neon flex items-center gap-1 group/btn transition-colors"
                        >
                          View Details
                          <ChevronRight size={14} className="group-hover/btn:translate-x-1 transition-transform" />
                        </button>
                      </div>
                    </div>

                    {/* Bottom Tech Tags */}
                    <div className="p-4 bg-charcoal-light/40 border-t border-white/5">
                      <div className="flex flex-wrap gap-1.5">
                        {project.techStack.map((tech, i) => (
                          <span key={i} className="text-[11px] font-mono text-gray-400 flex items-center gap-1 bg-charcoal-base px-2 py-0.5 rounded border border-white/5">
                            <span className="w-1 h-1 rounded-full bg-neon"></span>
                            {tech}
                          </span>
                        ))}
                      </div>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </div>
        )}

        {/* MORE PROJECTS GRID */}
        {moreProjects.length > 0 && (
          <div>
            <div className="flex items-center gap-3 mb-6">
              <Activity className="text-neon" size={18} />
              <h3 className="text-xl md:text-2xl font-bold text-white font-mono">
                // MORE ARCHIVES & EXPERIMENTS
              </h3>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {moreProjects.map((project, index) => (
                <motion.div
                  key={project.id}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: index * 0.05 }}
                  className="glass-card p-6 flex flex-col h-full border-white/5 hover:border-neon/30 group transition-all duration-300"
                >
                  <div className="flex justify-between items-start mb-3">
                    <span className="text-[11px] font-mono text-neon border border-neon/30 px-2 py-0.5 rounded bg-neon/10">
                      {project.category}
                    </span>
                    <span className="text-[11px] font-mono text-gray-500">
                      {project.projectType}
                    </span>
                  </div>

                  <h4 className="text-lg font-bold text-white mb-1 group-hover:text-neon transition-colors">
                    {project.title}
                  </h4>
                  {project.subtitle && (
                    <p className="text-xs font-mono text-neon/70 mb-2">
                      {project.subtitle}
                    </p>
                  )}

                  <p className="text-gray-400 text-xs mb-6 line-clamp-3 leading-relaxed flex-grow">
                    {project.description}
                  </p>

                  <div className="pt-4 border-t border-white/5 flex items-center justify-between mt-auto">
                    <div className="flex items-center gap-2">
                      {project.githubUrl && (
                        <a
                          href={project.githubUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="p-1.5 text-gray-400 hover:text-neon bg-charcoal-light rounded hover:bg-neon/10 transition-colors"
                          title="View Repository"
                        >
                          <Code size={16} />
                        </a>
                      )}
                      {project.liveDemoUrl && (
                        <a
                          href={project.liveDemoUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="p-1.5 text-neon hover:text-white bg-neon/10 rounded hover:bg-neon transition-colors"
                          title="View Live Demo"
                        >
                          <ExternalLink size={16} />
                        </a>
                      )}
                    </div>

                    <button
                      onClick={() => setSelectedProject(project)}
                      className="text-xs font-mono text-gray-400 hover:text-neon flex items-center gap-1 transition-colors"
                    >
                      Details &rarr;
                    </button>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        )}

      </div>

      {/* PROJECT DETAILS MODAL */}
      <AnimatePresence>
        {selectedProject && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 md:p-6 bg-black/80 backdrop-blur-md">
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              className="glass-card max-w-2xl w-full max-h-[90vh] overflow-y-auto border-neon/40 shadow-[0_0_30px_rgba(57,255,20,0.15)] p-6 md:p-8 relative"
            >
              {/* Close Button */}
              <button
                onClick={() => setSelectedProject(null)}
                className="absolute top-4 right-4 p-2 text-gray-400 hover:text-white bg-charcoal-light rounded-lg transition-colors border border-white/10"
              >
                <X size={20} />
              </button>

              {/* Modal Header */}
              <div className="flex items-center gap-2 mb-3">
                <span className="text-xs font-mono text-neon border border-neon/30 px-3 py-1 rounded bg-neon/10">
                  {selectedProject.category}
                </span>
                <span className="text-xs font-mono text-gray-400 border border-white/10 px-3 py-1 rounded bg-charcoal-light">
                  {selectedProject.projectType}
                </span>
              </div>

              <h3 className="text-2xl md:text-3xl font-bold text-white mb-1">
                {selectedProject.title}
              </h3>
              {selectedProject.subtitle && (
                <p className="text-sm font-mono text-neon mb-4">
                  {selectedProject.subtitle}
                </p>
              )}

              <p className="text-gray-300 text-sm md:text-base leading-relaxed mb-6">
                {selectedProject.detailedDescription || selectedProject.description}
              </p>

              {/* Main Features */}
              {selectedProject.mainFeatures && selectedProject.mainFeatures.length > 0 && (
                <div className="mb-6">
                  <h4 className="text-xs font-mono text-gray-400 uppercase tracking-wider mb-3 flex items-center gap-2">
                    <Server size={14} className="text-neon" />
                    Key Architecture & Features
                  </h4>
                  <ul className="space-y-2">
                    {selectedProject.mainFeatures.map((feat, i) => (
                      <li key={i} className="flex items-start gap-2 text-xs md:text-sm text-gray-300">
                        <Check size={16} className="text-neon shrink-0 mt-0.5" />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {/* Engineering Focus */}
              {selectedProject.engineeringFocus && selectedProject.engineeringFocus.length > 0 && (
                <div className="mb-6">
                  <h4 className="text-xs font-mono text-gray-400 uppercase tracking-wider mb-3 flex items-center gap-2">
                    <Cpu size={14} className="text-neon" />
                    Engineering Focus Area
                  </h4>
                  <div className="flex flex-wrap gap-2">
                    {selectedProject.engineeringFocus.map((focus, i) => (
                      <span key={i} className="text-xs font-mono px-2.5 py-1 rounded bg-neon/10 text-neon border border-neon/30">
                        {focus}
                      </span>
                    ))}
                  </div>
                </div>
              )}

              {/* Tech Stack */}
              <div className="mb-8">
                <h4 className="text-xs font-mono text-gray-400 uppercase tracking-wider mb-3">
                  Technologies Used
                </h4>
                <div className="flex flex-wrap gap-2">
                  {selectedProject.techStack.map((tech, i) => (
                    <span key={i} className="text-xs font-mono px-2.5 py-1 rounded bg-charcoal-light text-gray-300 border border-white/5">
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              {/* Actions */}
              <div className="flex flex-wrap items-center gap-4 pt-6 border-t border-white/10">
                {selectedProject.githubUrl && (
                  <a
                    href={selectedProject.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-5 py-2.5 bg-neon text-charcoal-base font-bold rounded-lg hover:bg-white transition-colors flex items-center gap-2 text-sm shadow-[0_0_15px_rgba(57,255,20,0.3)]"
                  >
                    <Code size={16} />
                    View Repository
                  </a>
                )}
                {selectedProject.liveDemoUrl && (
                  <a
                    href={selectedProject.liveDemoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-5 py-2.5 border border-neon text-neon hover:bg-neon/10 font-bold rounded-lg transition-colors flex items-center gap-2 text-sm"
                  >
                    <ExternalLink size={16} />
                    Launch Live Demo
                  </a>
                )}
                {selectedProject.additionalLinks?.map((link, idx) => (
                  <a
                    key={idx}
                    href={link.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-4 py-2.5 border border-white/15 bg-charcoal-light text-gray-200 hover:border-neon hover:text-neon font-bold rounded-lg transition-colors flex items-center gap-2 text-sm"
                  >
                    <ExternalLink size={15} />
                    {link.label}
                  </a>
                ))}
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
};
