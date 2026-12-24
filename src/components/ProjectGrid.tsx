import React, { useState } from 'react';
import { ExternalLink, Github } from 'lucide-react';
import { SectionHeading } from './SectionHeading';
import { ProjectCard } from './ProjectCard';
import { Project, projectsData } from '../data/projects';

interface ProjectGridProps {
  onOpenCaseStudy: (project: Project) => void;
  onOpenLiveDemo?: (project: Project) => void;
}

export const ProjectGrid: React.FC<ProjectGridProps> = ({ onOpenCaseStudy, onOpenLiveDemo }) => {
  const [filter, setFilter] = useState<'all' | 'flagship'>('all');
  const main = projectsData.filter((p) => !p.lab);
  const lab = projectsData.filter((p) => p.lab);
  const shown = filter === 'flagship' ? main.filter((p) => p.featured) : main;

  return (
    <section id="projects" className="py-20 border-b border-[#262626] bg-[#0A0A0A] relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          number="04"
          badge="Featured Work"
          title="Digital products built for real users."
          subtitle="Flagship work first: award-winning Attendix, the God's Palace church platform, FideTV & FideSpace, and the Federal Polytechnic Ukana website. Latest pushes sync live from GitHub below."
        />

        <div className="mb-10 flex flex-wrap items-center gap-2">
          {([
            { id: 'all', label: 'All Projects' },
            { id: 'flagship', label: 'Flagship Only' },
          ] as const).map((cat) => (
            <button
              key={cat.id}
              onClick={() => setFilter(cat.id)}
              aria-pressed={filter === cat.id}
              className={`min-h-11 px-4 rounded text-xs font-mono font-bold uppercase tracking-wider transition-all ${
                filter === cat.id
                  ? 'bg-[#BEF264] text-black border border-[#BEF264]'
                  : 'bg-[#0F0F0F] border border-[#262626] text-[#AAA] hover:border-[#BEF264]/40 hover:text-white'
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 sm:gap-10">
          {shown.map((project) => (
            <ProjectCard key={project.slug} project={project} onOpenCaseStudy={onOpenCaseStudy} onOpenLiveDemo={onOpenLiveDemo} />
          ))}
        </div>

        {filter === 'all' && lab.length > 0 && (
          <div className="mt-14">
            <h3 className="font-mono text-xs font-bold uppercase tracking-[0.25em] text-[#888]">Lab &amp; learning projects</h3>
            <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
              {lab.map((p) => (
                <article key={p.slug} className="flex items-center gap-4 rounded border border-[#262626] bg-[#0D0D0D] p-4">
                  <img src={p.image} alt="" loading="lazy" className="h-16 w-24 shrink-0 rounded object-cover" />
                  <div className="min-w-0 flex-1">
                    <h4 className="truncate font-bold text-white">{p.title}</h4>
                    <p className="line-clamp-2 text-xs text-[#AAA]">{p.shortDescription}</p>
                    <div className="mt-1 flex gap-2">
                      {p.liveUrl && (
                        <a href={p.liveUrl} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center gap-1 font-mono text-[11px] font-bold uppercase tracking-wider text-[#BEF264] hover:underline">
                          Live <ExternalLink className="h-3 w-3" />
                        </a>
                      )}
                      {p.githubUrl && (
                        <a href={p.githubUrl} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center gap-1 font-mono text-[11px] font-bold uppercase tracking-wider text-[#AAA] hover:text-white">
                          <Github className="h-3.5 w-3.5" /> Code
                        </a>
                      )}
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  );
};
