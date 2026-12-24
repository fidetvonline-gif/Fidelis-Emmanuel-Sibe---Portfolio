export interface GithubRepo {
  name: string;
  description: string;
  language: string | null;
  languageColor: string;
  stars: number;
  forks: number;
  url: string;
  homepage?: string | null;
  /** ISO timestamp of the last push (pushed_at from the GitHub API). */
  pushedAt: string;
  topics: string[];
}

/**
 * No fabricated fallback data: counts and repositories are shown only
 * after the live GitHub API responds. Whatever Fidelis pushes to GitHub
 * appears on the portfolio automatically.
 */
export const githubProfileData = {
  username: 'fidetvonline-gif',
  profileUrl: 'https://github.com/fidetvonline-gif',
};
