import { useState, useEffect, useCallback } from 'react';
import { GithubRepo } from '../data/github';

export interface DynamicGithubData {
  username: string;
  profileUrl: string;
  /** null until the live API responds — never show invented counts. */
  publicReposCount: number | null;
  followersCount: number | null;
  repos: GithubRepo[];
  primaryLanguages: { name: string; percentage: number; color: string }[];
  loading: boolean;
  error: string | null;
  lastSynced: Date | null;
  refresh: () => Promise<void>;
}

const LANGUAGE_COLORS: Record<string, string> = {
  TypeScript: '#3178c6', JavaScript: '#f7df1e', PHP: '#4f5d95', Python: '#3572A5',
  HTML: '#e34c26', CSS: '#563d7c', Vue: '#41b883', Go: '#00ADD8', Rust: '#deb887',
  Java: '#b07219', Shell: '#89e051', Kotlin: '#A97BFF', Dart: '#00B4AB',
};

const CACHE_KEY = 'portfolio-github-cache-v2';
const CACHE_MS = 10 * 60 * 1000;

interface CacheShape {
  at: number;
  publicReposCount: number | null;
  followersCount: number | null;
  repos: GithubRepo[];
}

function normalizeHomepage(h: unknown): string | null {
  if (typeof h !== 'string' || !h.trim()) return null;
  const v = h.trim();
  return v.startsWith('http') ? v : `https://${v}`;
}

export function useGithubRepos(username = 'fidetvonline-gif'): DynamicGithubData {
  const [repos, setRepos] = useState<GithubRepo[]>([]);
  const [publicReposCount, setPublicReposCount] = useState<number | null>(null);
  const [followersCount, setFollowersCount] = useState<number | null>(null);
  const [languages, setLanguages] = useState<DynamicGithubData['primaryLanguages']>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [lastSynced, setLastSynced] = useState<Date | null>(null);

  const apply = useCallback((data: CacheShape, syncedAt: Date) => {
    setRepos(data.repos);
    setPublicReposCount(data.publicReposCount);
    setFollowersCount(data.followersCount);
    const counts: Record<string, number> = {};
    let total = 0;
    data.repos.forEach((r) => {
      if (r.language) { counts[r.language] = (counts[r.language] || 0) + 1; total++; }
    });
    setLanguages(
      total === 0 ? [] : Object.entries(counts)
        .map(([name, count]) => ({ name, percentage: Math.round((count / total) * 100), color: LANGUAGE_COLORS[name] || '#BEF264' }))
        .sort((a, b) => b.percentage - a.percentage)
        .slice(0, 6),
    );
    setLastSynced(syncedAt);
  }, []);

  const fetchGithubData = useCallback(async (force = false) => {
    // Short session cache avoids burning the unauthenticated rate limit
    // on repeat views; a push still shows within minutes, and the
    // Refresh button bypasses the cache.
    if (!force) {
      try {
        const raw = sessionStorage.getItem(CACHE_KEY);
        if (raw) {
          const cached = JSON.parse(raw) as CacheShape;
          if (Date.now() - cached.at < CACHE_MS && cached.repos.length > 0) {
            apply(cached, new Date(cached.at));
            setLoading(false);
            return;
          }
        }
      } catch { /* cache is best-effort */ }
    }
    setLoading(true);
    setError(null);
    try {
      const [userRes, reposRes] = await Promise.all([
        fetch(`https://api.github.com/users/${username}`),
        // sort=pushed: most recently pushed project first, so whatever
        // Fidelis pushes to GitHub leads this section automatically.
        fetch(`https://api.github.com/users/${username}/repos?sort=pushed&direction=desc&per_page=100`),
      ]);
      if (!reposRes.ok) throw new Error(`GitHub API ${reposRes.status}`);
      const rawRepos = await reposRes.json();
      if (!Array.isArray(rawRepos)) throw new Error('Unexpected GitHub response');

      let publicCount: number | null = null;
      let followers: number | null = null;
      if (userRes.ok) {
        const u = await userRes.json();
        publicCount = typeof u.public_repos === 'number' ? u.public_repos : null;
        followers = typeof u.followers === 'number' ? u.followers : null;
      }

      const mapped: GithubRepo[] = rawRepos
        .filter((r: any) => !r.fork && !r.archived)
        .map((r: any) => ({
          name: r.name,
          description: r.description || 'No description yet — open the repository to see the code.',
          language: r.language || null,
          languageColor: LANGUAGE_COLORS[r.language] || '#BEF264',
          stars: r.stargazers_count || 0,
          forks: r.forks_count || 0,
          url: r.html_url,
          homepage: normalizeHomepage(r.homepage),
          pushedAt: r.pushed_at || r.updated_at || '',
          topics: Array.isArray(r.topics) ? r.topics : [],
        }))
        .sort((a, b) => +new Date(b.pushedAt) - +new Date(a.pushedAt));

      const data: CacheShape = { at: Date.now(), publicReposCount: publicCount, followersCount: followers, repos: mapped };
      try { sessionStorage.setItem(CACHE_KEY, JSON.stringify(data)); } catch { /* ignore */ }
      apply(data, new Date());
    } catch (err: any) {
      console.warn('GitHub API fetch failed:', err?.message);
      setError('Could not reach GitHub just now. The curated projects above are still live — tap Refresh to try again.');
    } finally {
      setLoading(false);
    }
  }, [username, apply]);

  useEffect(() => { fetchGithubData(); }, [fetchGithubData]);

  return {
    username,
    profileUrl: `https://github.com/${username}`,
    publicReposCount,
    followersCount,
    repos,
    primaryLanguages: languages,
    loading,
    error,
    lastSynced,
    refresh: () => fetchGithubData(true),
  };
}
