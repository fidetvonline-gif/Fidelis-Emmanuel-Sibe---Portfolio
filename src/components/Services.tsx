import React from 'react';
import { Globe, Church, Video, Smartphone, Sparkles, MessageCircle, ArrowRight } from 'lucide-react';
import { SectionHeading } from './SectionHeading';
import { siteData } from '../data/site';

const services = [
  {
    icon: Globe,
    title: 'Website Design & Development',
    text: 'Fast, mobile-first business and institutional websites — like the Federal Polytechnic Ukana website — built to load quickly and convert visitors.',
  },
  {
    icon: Church,
    title: 'Church & Business Websites',
    text: 'Complete church platforms with sermons, live broadcast sync from Facebook, charity pages, prayer requests and giving — as built for God’s Palace.',
  },
  {
    icon: Video,
    title: 'Livestreaming & Media',
    text: 'Event livestreaming and media production through FideTV Media: multi-camera coverage, lower thirds, and broadcast-ready delivery.',
  },
  {
    icon: Smartphone,
    title: 'Web & Mobile Apps',
    text: 'Full-stack apps with authentication, databases and Android builds — attendance systems, stores, dashboards and member platforms.',
  },
  {
    icon: Sparkles,
    title: 'AI Tools & Automation',
    text: 'Practical AI features inside real products: assistants, analytics summaries, content automation and API integrations.',
  },
];

const steps = [
  { n: '01', title: 'Understand', text: 'We define the problem, audience and must-have features first — no building blind.' },
  { n: '02', title: 'Build', text: 'You see a working preview early and give feedback while it is still cheap to change.' },
  { n: '03', title: 'Launch', text: 'Deployed on your real domain, tested on mobile, with handover you can actually use.' },
  { n: '04', title: 'Support', text: 'Updates, fixes and improvements after launch — your site keeps getting better.' },
];

export const Services: React.FC = () => {
  const wa = `https://wa.me/234${siteData.whatsapp.replace(/^0/, '')}?text=${encodeURIComponent('Hello Fidelis, I need a website/app for my business. Can we talk?')}`;
  return (
    <section id="services" className="py-20 border-b border-[#262626] bg-[#0A0A0A] relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          number="03"
          badge="Services"
          title="What you can hire me to build."
          subtitle="Websites, church platforms, livestreaming, apps and AI tools — designed, built and supported end to end."
        />
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {services.map((s) => (
            <article key={s.title} className="rounded border border-[#262626] bg-[#0D0D0D] p-6 transition-colors hover:border-[#BEF264]/60">
              <s.icon className="h-7 w-7 text-[#BEF264]" />
              <h3 className="mt-4 text-lg font-bold text-white">{s.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-[#AAA]">{s.text}</p>
            </article>
          ))}
          <article className="flex flex-col justify-between rounded border border-[#BEF264]/50 bg-[#BEF264]/10 p-6">
            <div>
              <MessageCircle className="h-7 w-7 text-[#BEF264]" />
              <h3 className="mt-4 text-lg font-bold text-white">Have a project in mind?</h3>
              <p className="mt-2 text-sm leading-relaxed text-[#CCC]">Tell me what you want to build on WhatsApp and I will reply with next steps.</p>
            </div>
            <a href={wa} target="_blank" rel="noopener noreferrer" className="mt-5 inline-flex min-h-11 items-center justify-center gap-2 rounded bg-[#BEF264] px-5 font-mono text-xs font-extrabold uppercase tracking-wider text-black transition-colors hover:bg-[#d4fc79]">
              Chat on WhatsApp <ArrowRight className="h-4 w-4" />
            </a>
          </article>
        </div>

        <h3 className="mt-14 font-mono text-xs font-bold uppercase tracking-[0.25em] text-[#BEF264]">How we work</h3>
        <div className="mt-5 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {steps.map((s) => (
            <div key={s.n} className="rounded border border-[#262626] bg-[#0F0F0F] p-5">
              <p className="font-mono text-2xl font-black text-[#BEF264]">{s.n}</p>
              <h4 className="mt-2 font-bold text-white">{s.title}</h4>
              <p className="mt-1.5 text-sm leading-relaxed text-[#AAA]">{s.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
