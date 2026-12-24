import React from 'react';
import { SectionHeading } from './SectionHeading';
import { skillsData } from '../data/skills';

/** Compact skill chips — honest labels, no fake "verified" badges. */
export const SkillsGrid: React.FC = () => (
  <section id="skills" className="py-20 border-b border-[#262626] bg-[#0A0A0A] relative">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <SectionHeading
        number="05"
        badge="Technical Stack"
        title="Tools I build with."
        subtitle="The stack behind the projects above — frontend, backend, databases, deployment and AI. Highlighted chips are my core specialties."
      />
      <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
        {skillsData.map((cat) => (
          <div key={cat.id}>
            <h3 className="font-mono text-xs font-bold uppercase tracking-[0.22em] text-[#BEF264]">{cat.name}</h3>
            <p className="mt-1 text-sm text-[#888]">{cat.description}</p>
            <div className="mt-3 flex flex-wrap gap-2">
              {cat.skills.map((skill) => (
                <span
                  key={skill.name}
                  title={skill.description}
                  className={`inline-flex min-h-9 items-center gap-1.5 rounded-full border px-3.5 py-1.5 text-[13px] font-medium ${
                    skill.highlight
                      ? 'border-[#BEF264]/60 bg-[#BEF264]/10 text-white'
                      : 'border-[#262626] bg-[#0F0F0F] text-[#CCC]'
                  }`}
                >
                  {skill.highlight && <span className="h-1.5 w-1.5 rounded-full bg-[#BEF264]" aria-hidden />}
                  {skill.name}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  </section>
);
