import React from 'react';
import { ArrowUpRight } from 'lucide-react';
import { Project } from '../utils/data';

interface ProjectCardProps {
  project: Project;
  onOpenDetails: (project: Project) => void;
}

export const ProjectCard: React.FC<ProjectCardProps> = ({ project, onOpenDetails }) => {
  return (
    <div className="group relative rounded-xl overflow-hidden bg-brand-card border border-slate-900 transition-all duration-350 hover:border-slate-800 hover:-translate-y-1">
      {/* Background ambient glow on hover */}
      <div className="absolute inset-0 bg-gradient-to-tr from-brand-purple/5 to-brand-blue/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
      
      {/* Image container */}
      <div className="aspect-video relative overflow-hidden bg-slate-950">
        <img
          src={project.imageUrl}
          alt={project.title}
          className="object-cover w-full h-full transform group-hover:scale-105 transition-transform duration-700 ease-out"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-brand-dark via-brand-dark/20 to-transparent opacity-80" />
        
        {/* Category tag */}
        <span className="absolute top-4 left-4 px-2.5 py-1 text-xs font-semibold rounded bg-brand-dark/85 text-brand-purple border border-brand-purple/20">
          {project.category}
        </span>
      </div>

      {/* Content */}
      <div className="p-6 relative z-10 flex flex-col gap-4">
        <div>
          <h3 className="text-xl font-bold text-white group-hover:text-brand-purple transition-colors mb-2">
            {project.title}
          </h3>
          <p className="text-slate-400 text-sm leading-relaxed line-clamp-2">
            {project.description}
          </p>
        </div>

        {/* Tags */}
        <div className="flex flex-wrap gap-1.5 mt-1">
          {project.tags.map((tag) => (
            <span
              key={tag}
              className="text-[11px] font-medium text-slate-500 bg-slate-950/60 px-2 py-0.5 rounded border border-slate-900"
            >
              {tag}
            </span>
          ))}
        </div>

        {/* Button */}
        <button
          onClick={() => onOpenDetails(project)}
          className="mt-2 inline-flex items-center text-sm font-semibold text-brand-blue group-hover:text-brand-cyan hover:underline transition-colors w-fit gap-1"
        >
          Visualizar detalhes
          <ArrowUpRight className="w-4 h-4 transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
        </button>
      </div>
    </div>
  );
};
