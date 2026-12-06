import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Hero } from '../components/sections/Hero';
import { About } from '../components/sections/About';
import { Education } from '../components/sections/Education';
import { TechStack } from '../components/sections/TechStack';
import { Workflow } from '../components/sections/Workflow';
import { Experience } from '../components/sections/Experience';
import { Certifications } from '../components/sections/Certifications';
import { Contact } from '../components/sections/Contact';
import { projectsList } from '../data/projects';
import { ArrowRight, Code, ExternalLink, Layers, Sparkles } from 'lucide-react';

export const HomePage = () => {
  const featuredProjects = projectsList.filter(p => p.isFeatured).slice(0, 6);

  return (
    <>
      <Hero />
      <About />
      <Education />
      <TechStack />

      {/* FEATURED PROJECTS PREVIEW ON HOME PAGE */}
      <section id="projects" className="py-24 relative bg-charcoal-base">
        <div className="container mx-auto px-6 md:px-12 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="mb-12 flex flex-col md:flex-row md:items-end justify-between gap-6"
          >
            <div>
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-neon/10 text-neon font-mono text-xs mb-3 border border-neon/30">
                <Layers size={14} />
                FEATURED ARCHITECTURES
              </div>
              <h2 className="text-3xl md:text-5xl font-bold text-white mb-4">
                Featured <span className="text-neon">Projects</span>
              </h2>
              <p className="text-gray-400 max-w-2xl text-sm md:text-base">
                Key backend systems, LLM &amp; NLP pipelines, Kimball Star Schema ETL warehouses, AI automation workflows, IoT monitoring, and DevOps deployments. Visit the dedicated project pages to explore full details and repositories.
              </p>
            </div>

            <Link
              to="/projects"
              className="inline-flex items-center gap-2 px-6 py-3 bg-neon text-charcoal-base font-bold text-sm rounded-lg hover:bg-white transition-colors duration-300 shadow-[0_0_20px_rgba(57,255,20,0.3)] shrink-0"
            >
              <Sparkles size={16} />
              View All Projects & Dedicated Pages
              <ArrowRight size={16} />
            </Link>
          </motion.div>

          {/* Grid Preview */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-12">
            {featuredProjects.map((project, index) => (
              <motion.div
                key={project.id}
                initial={{ opacity: 0, y: 25 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.08 }}
                className="glass-card p-6 md:p-8 flex flex-col justify-between border-white/10 hover:border-neon/50 group transition-all duration-300"
              >
                <div>
                  <div className="flex flex-wrap justify-between items-start mb-4 gap-2">
                    <div className="flex flex-wrap items-center gap-1.5">
                      <span className="text-xs font-mono text-neon border border-neon/30 px-2.5 py-0.5 rounded bg-neon/10 font-medium">
                        {project.category}
                      </span>
                      {project.secondaryCategories?.slice(0, 1).map((sec) => (
                        <span
                          key={sec}
                          className="text-[11px] font-mono text-gray-300 border border-white/10 px-2 py-0.5 rounded bg-charcoal-light"
                        >
                          {sec}
                        </span>
                      ))}
                    </div>
                    <span className="text-xs font-mono text-gray-400 border border-white/5 px-2.5 py-0.5 rounded bg-charcoal-light">
                      {project.projectType}
                    </span>
                  </div>

                  <h3 className="text-2xl font-bold text-white mb-1 group-hover:text-neon transition-colors">
                    {project.title}
                  </h3>
                  {project.subtitle && (
                    <p className="text-xs font-mono text-neon/80 mb-3">
                      {project.subtitle}
                    </p>
                  )}

                  <p className="text-gray-300 text-sm mb-5 leading-relaxed">
                    {project.description}
                  </p>

                  {/* Tech Stack Preview */}
                  <div className="flex flex-wrap gap-1.5 mb-6">
                    {project.techStack.slice(0, 5).map((tech, i) => (
                      <span
                        key={i}
                        className="text-[11px] font-mono text-gray-400 flex items-center gap-1 bg-charcoal-light/70 px-2 py-0.5 rounded border border-white/5"
                      >
                        <span className="w-1 h-1 rounded-full bg-neon"></span>
                        {tech}
                      </span>
                    ))}
                    {project.techStack.length > 5 && (
                      <span className="text-[11px] font-mono text-neon/80 bg-neon/5 px-2 py-0.5 rounded border border-neon/20">
                        +{project.techStack.length - 5} more
                      </span>
                    )}
                  </div>
                </div>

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
                        Repo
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
                        Demo
                      </a>
                    )}
                  </div>

                  <Link
                    to={`/project/${project.id}`}
                    className="text-xs font-bold text-neon hover:text-white flex items-center gap-1 group/link transition-colors"
                  >
                    Dedicated Page
                    <ArrowRight size={14} className="group-hover/link:translate-x-1 transition-transform" />
                  </Link>
                </div>
              </motion.div>
            ))}
          </div>

          <div className="text-center">
            <Link
              to="/projects"
              className="inline-flex items-center gap-2 px-8 py-4 border border-neon/50 text-neon hover:bg-neon hover:text-charcoal-base font-bold text-sm rounded-lg transition-all duration-300"
            >
              Explore All {projectsList.length} Projects on Dedicated Page
              <ArrowRight size={16} />
            </Link>
          </div>
        </div>
      </section>

      <Workflow />
      <Experience />
      <Certifications />
      <Contact />
    </>
  );
};
