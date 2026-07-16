import React, { useState } from 'react';
import { ExternalLink, ArrowUpRight, FolderGit2, Filter } from 'lucide-react';
import { Github } from './BrandIcons';
import { portfolioData } from '../data/portfolioData';
import ProjectModal from './ProjectModal';

export default function Projects() {
  const projects = portfolioData.projects;
  const [filter, setFilter] = useState('All Projects');
  const [selectedProject, setSelectedProject] = useState(null);

  const categories = ['All Projects', 'Web Dev', 'AI / ML', 'Hardware / IoT', 'Python'];

  const filteredProjects = projects.filter(project => {
    if (filter === 'All Projects') return true;
    if (filter === 'Python') {
      return project.technologies.some(tech => tech.toLowerCase() === 'python');
    }
    return project.category === filter;
  });

  return (
    <section id="projects" className="py-20 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Heading */}
        <div className="text-center mb-12">
          <span className="text-xs font-mono font-bold uppercase tracking-wider text-cyan-500 dark:text-cyan-400 block mb-1">
            PROJECTS
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight mb-2">
            My <span className="text-cyan-500 dark:text-cyan-400">Projects</span>
          </h2>
          <div className="h-1 w-16 bg-cyan-500 mx-auto rounded-full mt-3" />
          <p className="mt-4 text-slate-600 dark:text-slate-400 max-w-xl mx-auto text-sm">
            A selection of my recent works ranging from AI study agents to embedded microcontrollers.
          </p>
        </div>

        {/* Project Filters (Screenshot 2) */}
        <div className="flex flex-wrap justify-center items-center gap-2 mb-12">
          <div className="flex items-center text-slate-450 dark:text-slate-500 mr-2">
            <Filter size={18} />
          </div>
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setFilter(cat)}
              className={`px-4.5 py-1.5 rounded-xl text-sm font-semibold border transition-all duration-200 ${
                filter === cat
                  ? 'bg-cyan-500 border-cyan-500 text-white shadow-md shadow-cyan-500/10'
                  : 'bg-white dark:bg-slate-800 border-slate-200 dark:border-slate-800 text-slate-650 dark:text-slate-400 hover:border-cyan-500/30'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Projects Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto">
          {filteredProjects.map((project) => (
            <div 
              key={project.id}
              className="group rounded-3xl glass-card border border-slate-200/50 dark:border-slate-800/50 overflow-hidden hover:border-cyan-500/30 transition-all duration-300 flex flex-col h-full hover:shadow-lg hover:shadow-cyan-500/5"
            >
              {/* Project Card Image Header */}
              <div className="relative h-48 overflow-hidden shrink-0">
                <img 
                  src={project.imageUrl} 
                  alt={project.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                />
                <div className="absolute inset-0 bg-slate-950/20 group-hover:bg-slate-950/40 transition-colors duration-300" />
                
                {/* Category Badge overlay */}
                <div className="absolute top-4 left-4">
                  <span className="inline-block px-2.5 py-0.5 rounded-lg text-xs font-bold uppercase tracking-wider text-cyan-400 bg-slate-900/80 backdrop-blur-sm border border-slate-700/50">
                    {project.category}
                  </span>
                </div>
              </div>

              {/* Card Body details */}
              <div className="p-6 flex flex-col justify-between flex-1 space-y-6">
                <div>
                  <h3 className="text-xl font-bold text-slate-800 dark:text-slate-100 group-hover:text-cyan-500 dark:group-hover:text-cyan-400 transition-colors mb-2">
                    {project.title}
                  </h3>
                  <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed line-clamp-3">
                    {project.shortDescription}
                  </p>
                </div>

                {/* Tech tags and action buttons */}
                <div className="space-y-4">
                  <div className="flex flex-wrap gap-1.5">
                    {project.technologies.slice(0, 4).map((tech, i) => (
                      <span 
                        key={i}
                        className="px-2 py-0.5 rounded-lg text-xs font-semibold bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400 border border-slate-200/20 dark:border-slate-800/30"
                      >
                        {tech}
                      </span>
                    ))}
                    {project.technologies.length > 4 && (
                      <span className="px-2 py-0.5 rounded-lg text-xs font-mono text-slate-400">
                        +{project.technologies.length - 4} more
                      </span>
                    )}
                  </div>

                  <div className="flex items-center justify-between gap-4 pt-2 border-t border-slate-100 dark:border-slate-800/80">
                    <div className="flex gap-2">
                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="p-2 rounded-xl text-slate-500 hover:text-cyan-500 dark:text-slate-400 dark:hover:text-cyan-400 bg-slate-50 dark:bg-slate-800/50 border border-slate-200/50 dark:border-slate-800 transition-colors"
                        title="GitHub Repository"
                      >
                        <Github size={16} />
                      </a>
                      {project.liveDemoUrl && (
                        <a
                          href={project.liveDemoUrl}
                          target="_blank"
                          rel="noreferrer"
                          className="p-2 rounded-xl text-slate-550 hover:text-cyan-550 dark:text-slate-400 dark:hover:text-cyan-400 bg-slate-50 dark:bg-slate-800/50 border border-slate-200/50 dark:border-slate-800 transition-colors"
                          title="Live Demo"
                        >
                          <ExternalLink size={16} />
                        </a>
                      )}
                    </div>

                    <button
                      onClick={() => setSelectedProject(project)}
                      className="flex items-center gap-1.5 text-xs font-bold text-cyan-500 dark:text-cyan-400 hover:text-cyan-600 dark:hover:text-cyan-300 transition-colors"
                    >
                      <span>View Details</span>
                      <ArrowUpRight size={14} />
                    </button>
                  </div>
                </div>

              </div>
            </div>
          ))}
        </div>

        {/* Project detail modal */}
        {selectedProject && (
          <ProjectModal 
            project={selectedProject} 
            onClose={() => setSelectedProject(null)} 
          />
        )}

      </div>
    </section>
  );
}
