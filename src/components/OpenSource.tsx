import React, { useState } from 'react';
import { SectionHeading } from './SectionHeading';
import { useGithubRepos } from '../hooks/useGithubRepos';
import { LivePreview } from './LivePreview';
import { liveScreenshotUrl } from '../utils/liveScreenshot';
import { Github, Star, GitFork, ExternalLink, RefreshCw, Search, Globe, AlertCircle } from 'lucide-react';

function timeAgo(iso: string): string {
  const then = +new Date(iso);
  if (!then) return '';
  const days = Math.floor((Date.now() - then) / 86400000);
  if (days <= 0) return 'pushed today';
  if (days === 1) return 'pushed yesterday';
  if (days < 30) return `pushed ${days} days ago`;
  const months = Math.floor(days / 30);
  if (months < 12) return `pushed ${months} mo ago`;
  return `pushed ${Math.floor(months / 12)} yr ago`;
}

const PAGE = 12;

export const OpenSource: React.FC = () => {
  const { username, profileUrl, publicReposCount, followersCount, repos, primaryLanguages, loading, error, lastSynced, refresh } =
    useGithubRepos('fidetvonline-gif');
  const [searchQuery, setSearchQuery] = useState('');
  const [showAll, setShowAll] = useState(false);

  const filtered = repos.filter((r) =>
    [r.name, r.description, r.language || '', ...r.topics].join(' ').toLowerCase().includes(searchQuery.toLowerCase()),
  );
  const visible = showAll || searchQuery ? filtered : filtered.slice(0, PAGE);

  return (
    <section id="opensource" className="py-20 border-b border-[#262626] bg-[#0A0A0A] relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          number="06"
          badge="Latest from GitHub"
          title="Building in public — auto-updated."
          subtitle="This section syncs live from GitHub, newest push first. Whatever I push to GitHub appears here automatically, with a screenshot of its live website and its live link."
        />

        <div className="mb-8 rounded border border-[#262626] bg-[#0F0F0F] p-6 sm:p-8">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <div className="rounded border border-[#262626] bg-[#0A0A0A] p-3 text-white"><Github className="h-6 w-6" /></div>
              <div>
                <h3 className="flex flex-wrap items-center gap-2 text-xl font-bold text-white">
                  @{username}
                  <span className="inline-flex items-center gap-1 rounded border border-[#BEF264]/30 bg-[#BEF264]/10 px-2 py-0.5 font-mono text-[10px] font-bold uppercase tracking-wider text-[#BEF264]">
                    <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-[#BEF264]" />
                    {loading && repos.length === 0 ? 'Syncing…' : error ? 'Sync paused' : 'Live sync'}
                  </span>
                </h3>
                <p className="pt-1 font-mono text-xs text-[#888]">
                  {publicReposCount !== null ? `${publicReposCount} public repositories` : 'Counting repositories…'}
                  {followersCount !== null ? ` • ${followersCount} followers` : ''}
                  {lastSynced ? ` • synced ${lastSynced.toLocaleTimeString()}` : ''}
                </p>
              </div>
            </div>
            <button onClick={() => refresh()} disabled={loading} className="inline-flex min-h-11 items-center gap-2 rounded border border-[#262626] bg-[#0A0A0A] px-4 font-mono text-xs font-bold uppercase tracking-wider text-white transition-colors hover:border-[#BEF264] hover:text-[#BEF264] disabled:opacity-50">
              <RefreshCw className={`h-4 w-4 text-[#BEF264] ${loading ? 'animate-spin' : ''}`} />
              {loading ? 'Syncing…' : 'Refresh'}
            </button>
          </div>

          {primaryLanguages.length > 0 && (
            <div className="mt-6">
              <div className="flex h-2 w-full overflow-hidden rounded border border-[#262626] bg-[#0A0A0A]">
                {primaryLanguages.map((l) => (
                  <div key={l.name} style={{ width: `${l.percentage}%`, backgroundColor: l.color }} title={`${l.name}: ${l.percentage}%`} />
                ))}
              </div>
              <div className="mt-2 flex flex-wrap gap-3 font-mono text-xs text-[#AAA]">
                {primaryLanguages.map((l) => (
                  <span key={l.name} className="flex items-center gap-1.5">
                    <span className="h-2 w-2 rounded-full" style={{ backgroundColor: l.color }} />{l.name} ({l.percentage}%)
                  </span>
                ))}
              </div>
            </div>
          )}

          <div className="relative mt-6 w-full sm:w-80">
            <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#888]" />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search projects, languages…"
              aria-label="Search GitHub projects"
              className="min-h-11 w-full rounded border border-[#262626] bg-[#0A0A0A] pl-10 pr-3 font-mono text-sm text-white placeholder-[#666] outline-none transition-colors focus:border-[#BEF264]"
            />
          </div>
        </div>

        {error && repos.length === 0 && (
          <div className="mb-8 flex flex-wrap items-center gap-3 rounded border border-amber-500/40 bg-amber-500/10 p-5 text-sm text-amber-200">
            <AlertCircle className="h-5 w-5 shrink-0" />
            <span className="flex-1">{error}</span>
            <button onClick={() => refresh()} className="min-h-11 rounded bg-[#BEF264] px-4 font-mono text-xs font-extrabold uppercase tracking-wider text-black">Try again</button>
          </div>
        )}

        {loading && repos.length === 0 ? (
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3" aria-label="Loading latest GitHub projects">
            {Array.from({ length: 6 }).map((_, i) => (
              <div key={i} className="animate-pulse rounded border border-[#262626] bg-[#0F0F0F] p-5">
                <div className="aspect-[2/1] rounded bg-[#1A1A1A]" />
                <div className="mt-4 h-4 w-2/3 rounded bg-[#1A1A1A]" />
                <div className="mt-2 h-3 w-full rounded bg-[#161616]" />
                <div className="mt-2 h-3 w-1/2 rounded bg-[#161616]" />
              </div>
            ))}
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {visible.map((repo) => (
              <article key={repo.name} className="group flex flex-col overflow-hidden rounded border border-[#262626] bg-[#0F0F0F] transition-colors hover:border-[#BEF264]/60">
                <a href={repo.homepage || repo.url} target="_blank" rel="noopener noreferrer" className="relative block aspect-[2/1] overflow-hidden bg-[#0A0A0A]" aria-label={`Open ${repo.name}`}>
                  {/* Real screenshot of the live website — not the GitHub
                      repository card. Repos without a live URL (or if the
                      screenshot fails) get a labelled placeholder. */}
                  <LivePreview
                    src={repo.homepage ? liveScreenshotUrl(repo.homepage) : undefined}
                    alt={repo.homepage ? `${repo.name} live website preview` : `${repo.name} project`}
                    fallbackLabel={repo.name}
                    fallbackSublabel={repo.homepage ? 'Live preview unavailable' : repo.language || 'Code on GitHub'}
                    imgClassName="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.03]"
                  />
                  {repo.homepage && (
                    <span className="absolute bottom-2 left-2 rounded bg-black/70 px-2 py-0.5 font-mono text-[10px] font-bold uppercase tracking-wider text-[#BEF264]">
                      Live site preview
                    </span>
                  )}
                </a>
                <div className="flex flex-1 flex-col p-5">
                  <div className="flex items-start justify-between gap-2">
                    <a href={repo.url} target="_blank" rel="noopener noreferrer" className="break-words font-mono text-base font-bold leading-snug text-white transition-colors hover:text-[#BEF264]">
                      {repo.name}
                    </a>
                    <span className="flex shrink-0 items-center gap-3 font-mono text-xs text-[#888]">
                      <span className="flex items-center gap-1" title="Stars"><Star className="h-3.5 w-3.5 text-[#BEF264]" />{repo.stars}</span>
                      <span className="flex items-center gap-1" title="Forks"><GitFork className="h-3.5 w-3.5" />{repo.forks}</span>
                    </span>
                  </div>
                  <p className="mt-2 line-clamp-3 flex-1 text-sm leading-relaxed text-[#AAA]">{repo.description}</p>
                  {repo.topics.length > 0 && (
                    <div className="mt-3 flex flex-wrap gap-1.5">
                      {repo.topics.slice(0, 4).map((t) => (
                        <span key={t} className="rounded border border-[#262626] bg-[#0A0A0A] px-2 py-0.5 font-mono text-[10px] text-[#888]">#{t}</span>
                      ))}
                    </div>
                  )}
                  <div className="mt-4 flex flex-wrap items-center gap-2 border-t border-[#262626] pt-3 font-mono text-xs text-[#888]">
                    {repo.language && (
                      <span className="flex items-center gap-1.5"><span className="h-2 w-2 rounded-full" style={{ backgroundColor: repo.languageColor }} />{repo.language}</span>
                    )}
                    <span className="text-[#666]">{timeAgo(repo.pushedAt)}</span>
                  </div>
                  <div className="mt-3 flex gap-2">
                    {repo.homepage && (
                      <a href={repo.homepage} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 flex-1 items-center justify-center gap-1.5 rounded bg-[#BEF264] px-3 font-mono text-[11px] font-extrabold uppercase tracking-wider text-black transition-colors hover:bg-[#d4fc79]">
                        <Globe className="h-3.5 w-3.5" /> Live site
                      </a>
                    )}
                    <a href={repo.url} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 flex-1 items-center justify-center gap-1.5 rounded border border-[#262626] px-3 font-mono text-[11px] font-bold uppercase tracking-wider text-[#CCC] transition-colors hover:border-[#BEF264]/60 hover:text-white">
                      <Github className="h-3.5 w-3.5" /> Code <ExternalLink className="h-3 w-3" />
                    </a>
                  </div>
                </div>
              </article>
            ))}
          </div>
        )}

        {!loading && filtered.length === 0 && repos.length > 0 && (
          <div className="rounded border border-[#262626] bg-[#0F0F0F] py-12 text-center font-mono text-sm text-[#888]">
            No projects match “{searchQuery}”.
          </div>
        )}

        <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
          {!showAll && !searchQuery && filtered.length > PAGE && (
            <button onClick={() => setShowAll(true)} className="inline-flex min-h-11 items-center rounded bg-[#BEF264] px-6 font-mono text-xs font-extrabold uppercase tracking-wider text-black transition-colors hover:bg-[#d4fc79]">
              Show all {filtered.length} projects
            </button>
          )}
          <a href={profileUrl} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center gap-2 rounded border border-[#262626] bg-[#0F0F0F] px-6 font-mono text-xs font-bold uppercase tracking-wider text-white transition-colors hover:border-[#BEF264] hover:text-[#BEF264]">
            <Github className="h-4 w-4 text-[#BEF264]" /> View @{username} on GitHub
          </a>
        </div>
      </div>
    </section>
  );
};
