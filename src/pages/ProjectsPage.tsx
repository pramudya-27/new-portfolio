import { useState } from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { projectsList } from '../data/projects';
import type { ProjectCategory } from '../types';
import { Search, Code, ExternalLink, ArrowLeft, ArrowRight, Layers, Sparkles, Activity, BookOpen } from 'lucide-react';

export const ProjectsPage = () => {
  const [activeCategory, setActiveCategory] = useState<ProjectCategory>('All');
  const [searchQuery, setSearchQuery] = useState('');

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

  const matchesProjectCategory = (project: (typeof projectsList)[number], cat: ProjectCategory) =>
    cat === 'All' || project.category === cat || Boolean(project.secondaryCategories?.includes(cat));

  const getCategoryCount = (cat: ProjectCategory) =>
    projectsList.filter((project) => matchesProjectCategory(project, cat)).length;

  // Filter projects by search query & category
  const normalizedQuery = searchQuery.trim().toLowerCase();
  const filteredProjects = projectsList.filter((project) => {
    const matchesCategory = matchesProjectCategory(project, activeCategory);
    const matchesSearch =
      !normalizedQuery ||
      project.title.toLowerCase().includes(normalizedQuery) ||
      (project.subtitle?.toLowerCase().includes(normalizedQuery) ?? false) ||
      project.description.toLowerCase().includes(normalizedQuery) ||
      project.category.toLowerCase().includes(normalizedQuery) ||
      project.projectType.toLowerCase().includes(normalizedQuery) ||
      (project.secondaryCategories?.some((c) => c.toLowerCase().includes(normalizedQuery)) ?? false) ||
      (project.engineeringFocus?.some((f) => f.toLowerCase().includes(normalizedQuery)) ?? false) ||
      project.techStack.some((t) => t.toLowerCase().includes(normalizedQuery));

    return matchesCategory && matchesSearch;
  });

  const featuredProjects = filteredProjects.filter((p) => p.isFeatured);
  const moreProjects = filteredProjects.filter((p) => !p.isFeatured);

  return (
    <div className="pt-28 pb-24 min-h-screen bg-charcoal-base">
      <div className="container mx-auto px-6 md:px-12">
        
        {/* Navigation back */}
        <div className="mb-8">
          <Link
            to="/"
            className="inline-flex items-center gap-2 text-xs font-mono text-gray-400 hover:text-neon transition-colors bg-charcoal-card border border-white/10 px-4 py-2 rounded-lg"
          >
            <ArrowLeft size={16} />
            Back to Home Landing
          </Link>
        </div>

        {/* Page Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="mb-12"
        >
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-neon/10 text-neon font-mono text-xs mb-4 border border-neon/30">
            <Sparkles size={14} />
            STANDALONE PROJECT ARCHIVES ({projectsList.length} PROJECTS)
          </div>
          <h1 className="text-4xl md:text-6xl font-extrabold text-white mb-4">
            System & Engineering <span className="text-neon">Projects</span>
          </h1>
          <p className="text-gray-400 text-base md:text-lg max-w-3xl leading-relaxed">
            Browse through all project repositories, LLM &amp; NLP pipelines, Kimball Star Schema ETL data warehouses, headless CMS portals, IoT sensor subscribers, RESTful backend microservices, and DevOps automation workflows.
          </p>
        </motion.div>

        {/* Search & Category Filter Controls */}
        <div className="mb-12 space-y-6">
          {/* Search Bar */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="relative max-w-xl w-full">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500" size={18} />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search by project name, domain, or tech stack (e.g. FastAPI, PyTorch, Star Schema, Strapi)..."
                className="w-full bg-charcoal-card border border-white/10 rounded-xl pl-12 pr-16 py-3.5 text-sm text-white placeholder-gray-500 focus:outline-none focus:border-neon focus:ring-1 focus:ring-neon transition-colors"
              />
              {searchQuery && (
                <button
                  onClick={() => setSearchQuery('')}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-xs font-mono text-gray-500 hover:text-white"
                >
                  Clear
                </button>
              )}
            </div>

            <div className="text-xs font-mono text-gray-400 shrink-0">
              Showing <span className="text-neon font-bold">{filteredProjects.length}</span> of {projectsList.length} projects
            </div>
          </div>

          {/* Category Filter Tabs */}
          <div className="flex flex-wrap gap-2">
            {categories.map((cat) => {
              const count = getCategoryCount(cat);
              const isActive = activeCategory === cat;
              return (
                <button
                  key={cat}
                  onClick={() => setActiveCategory(cat)}
                  className={`px-4 py-2 text-xs md:text-sm font-medium rounded-lg transition-all duration-300 border inline-flex items-center gap-2 ${
                    isActive
                      ? 'bg-neon text-charcoal-base border-neon shadow-[0_0_15px_rgba(57,255,20,0.3)] font-bold'
                      : 'bg-charcoal-card text-gray-400 border-white/5 hover:border-neon/30 hover:text-white'
                  }`}
                >
                  <span>{cat}</span>
                  <span
                    className={`text-[11px] font-mono px-1.5 py-0.5 rounded ${
                      isActive ? 'bg-charcoal-base/20 text-charcoal-base' : 'bg-white/5 text-gray-500'
                    }`}
                  >
                    {count}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* FEATURED PROJECTS SECTION */}
        {featuredProjects.length > 0 && (
          <div className="mb-16">
            <div className="flex items-center gap-3 mb-6">
              <span className="w-3 h-3 rounded-full bg-neon animate-pulse"></span>
              <h2 className="text-2xl font-bold text-white font-mono">
                // FEATURED SYSTEM ARCHITECTURES
              </h2>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              {featuredProjects.map((project, index) => (
                <motion.div
                  key={project.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.4, delay: index * 0.06 }}
                  className="glass-card flex flex-col h-full border-white/10 hover:border-neon/50 group transition-all duration-300 p-6 md:p-8"
                >
                  <div>
                    <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
                      <div className="flex flex-wrap items-center gap-1.5">
                        <span className="text-xs font-mono text-neon border border-neon/30 px-2.5 py-0.5 rounded bg-neon/10 font-medium">
                          {project.category}
                        </span>
                        {project.secondaryCategories?.map((sec) => (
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

                    <div className="flex flex-wrap gap-1.5 mb-6">
                      {project.techStack.slice(0, 6).map((tech, i) => (
                        <span
                          key={i}
                          className="text-[11px] font-mono text-gray-400 flex items-center gap-1 bg-charcoal-light/70 px-2 py-0.5 rounded border border-white/5"
                        >
                          <span className="w-1 h-1 rounded-full bg-neon"></span>
                          {tech}
                        </span>
                      ))}
                      {project.techStack.length > 6 && (
                        <span className="text-[11px] font-mono text-neon/80 bg-neon/5 px-2 py-0.5 rounded border border-neon/20">
                          +{project.techStack.length - 6} more
                        </span>
                      )}
                    </div>
                  </div>

                  <div className="pt-4 border-t border-white/5 flex flex-wrap items-center justify-between gap-4 mt-auto">
                    <div className="flex flex-wrap items-center gap-3">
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
                      {project.caseStudyUrl && (
                        <a
                          href={project.caseStudyUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-xs font-mono text-neon hover:text-white flex items-center gap-1.5 px-3 py-1.5 rounded bg-neon/10 border border-neon/30 hover:border-neon transition-colors"
                        >
                          <BookOpen size={14} />
                          Case Study
                        </a>
                      )}
                    </div>

                    <Link
                      to={`/project/${project.id}`}
                      className="text-xs font-bold text-neon hover:text-white flex items-center gap-1 group/btn transition-colors"
                    >
                      Project Page
                      <ArrowRight size={14} className="group-hover/btn:translate-x-1 transition-transform" />
                    </Link>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        )}

        {/* MORE PROJECTS SECTION */}
        {moreProjects.length > 0 && (
          <div>
            <div className="flex items-center gap-3 mb-6">
              <Activity className="text-neon" size={20} />
              <h2 className="text-2xl font-bold text-white font-mono">
                // MORE REPOSITORIES & EXPERIMENTS
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {moreProjects.map((project, index) => (
                <motion.div
                  key={project.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.3, delay: index * 0.05 }}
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

                  <h3 className="text-lg font-bold text-white mb-1 group-hover:text-neon transition-colors">
                    {project.title}
                  </h3>
                  {project.subtitle && (
                    <p className="text-xs font-mono text-neon/70 mb-2">
                      {project.subtitle}
                    </p>
                  )}

                  <p className="text-gray-400 text-xs mb-6 leading-relaxed flex-grow">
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
                      {project.caseStudyUrl && (
                        <a
                          href={project.caseStudyUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="p-1.5 text-neon hover:text-white bg-neon/10 rounded hover:bg-neon transition-colors"
                          title="Read Notion Case Study"
                        >
                          <BookOpen size={16} />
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

                    <Link
                      to={`/project/${project.id}`}
                      className="text-xs font-mono text-neon hover:text-white flex items-center gap-1 transition-colors"
                    >
                      View Page &rarr;
                    </Link>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        )}

        {filteredProjects.length === 0 && (
          <div className="text-center py-16 glass-card border-white/10">
            <Layers className="mx-auto text-gray-600 mb-3" size={48} />
            <p className="text-gray-400 text-base font-mono">
              {searchQuery
                ? `No projects found matching "${searchQuery}" in ${activeCategory}.`
                : `No projects found in ${activeCategory}.`}
            </p>
            <button
              onClick={() => {
                setSearchQuery('');
                setActiveCategory('All');
              }}
              className="mt-4 px-4 py-2 bg-neon/10 border border-neon/30 text-neon rounded-lg text-xs font-mono hover:bg-neon hover:text-charcoal-base transition-colors"
            >
              Reset Filters
            </button>
          </div>
        )}

      </div>
    </div>
  );
};
