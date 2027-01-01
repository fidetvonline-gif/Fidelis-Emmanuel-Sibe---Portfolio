import React from 'react';
import { ArrowUpRight, Check } from 'lucide-react';
import bookCover from '../assets/images/book-cover.jpg';

const learnings = [
  '7 practical AI services people in Nigeria already pay for — content, short videos, design, writing, WhatsApp systems and more',
  'How to start with free tools on your phone, with no laptop required to begin',
  'Naira pricing guides, client scripts and templates you can copy and adapt',
  'A 30-day plan to your first client, plus 30-60-90 day growth steps',
];

export const BookSection: React.FC = () => {
  return (
    <section id="book" className="py-20 border-b border-[#262626] bg-[#07090e]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 lg:gap-14 items-center">
          {/* Cover */}
          <div className="md:col-span-4 lg:col-span-3">
            <img
              src={bookCover}
              alt="How to Earn with AI in 2027 — ebook cover by Fidelis Emmanuel Sibe"
              width={800}
              height={1200}
              loading="lazy"
              className="w-full max-w-xs mx-auto md:mx-0 rounded border border-[#262626]"
            />
          </div>

          {/* Details */}
          <div className="md:col-span-8 lg:col-span-9">
            <p className="font-mono text-[11px] font-bold uppercase tracking-[0.2em] text-[#BEF264]">
              My Book
            </p>
            <h2 className="mt-3 text-3xl sm:text-4xl lg:text-5xl font-black tracking-tight text-white leading-[1.05]">
              How to Earn with AI in 2027
            </h2>
            <p className="mt-3 text-base sm:text-lg text-[#AAA] leading-relaxed max-w-2xl">
              A Practical Playbook for Students, Freelancers and Small Businesses in Nigeria.
              AI will not pay you. A skill will.
            </p>
            <p className="mt-4 text-sm sm:text-base text-[#888] leading-relaxed max-w-2xl">
              A 225-page ebook for students who want income around lectures, freelancers who
              want to deliver faster and charge better, and small businesses selling on WhatsApp.
              Inside:
            </p>

            <ul className="mt-5 space-y-2.5 max-w-2xl">
              {learnings.map((item) => (
                <li key={item} className="flex items-start gap-2.5 text-sm sm:text-base text-[#AAA] leading-relaxed">
                  <Check className="w-4 h-4 text-[#BEF264] shrink-0 mt-1" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>

            <p className="mt-5 text-sm text-[#888] max-w-2xl">
              No hype and no guaranteed income — earnings depend on skill, effort and consistency.
              Instant download after payment on Selar.
            </p>

            <div className="mt-7 flex flex-wrap items-center gap-5">
              <span className="text-2xl font-black text-white">₦5,000</span>
              <a
                href="https://selar.com/734xi88432"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-11 items-center gap-1.5 rounded bg-[#BEF264] px-5 py-2.5 text-sm font-bold text-black transition-colors hover:bg-white"
              >
                Buy on Selar
                <ArrowUpRight className="w-4 h-4" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
