import { useState, useEffect } from "react";

const CACHE_KEY = "github_repos_dre3amw3aver";
const CACHE_TTL = 1000 * 60 * 15; // 15 minutes

export default function GithubRepos() {
  const [repos, setRepos] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [usingCache, setUsingCache] = useState(false);

  useEffect(() => {
    const fetchRepos = async () => {
      try {
        setLoading(true);
        setError(null);

        // 1. Check for fresh cached data first to avoid GitHub's 60 req/hr unauthenticated limit
        const cachedRaw = localStorage.getItem(CACHE_KEY);
        if (cachedRaw) {
          const { timestamp, data } = JSON.parse(cachedRaw);
          if (Date.now() - timestamp < CACHE_TTL && Array.isArray(data)) {
            setRepos(data);
            setUsingCache(true);
            setLoading(false);
            return;
          }
        }

        // 2. Fetch live data from GitHub REST API
        const response = await fetch(
          "https://api.github.com/users/dre3amw3aver/repos?sort=updated&per_page=6",
          {
            headers: {
              Accept: "application/vnd.github+json",
            },
          }
        );

        if (!response.ok) {
          if (response.status === 403) {
            throw new Error(
              "GitHub API rate limit reached (60 requests/hour for public networks). Try again shortly or view directly on GitHub."
            );
          }
          throw new Error(`GitHub API error: ${response.status}`);
        }

        const data = await response.json();
        setRepos(data);
        setUsingCache(false);

        // Save to localStorage for future reloads
        localStorage.setItem(
          CACHE_KEY,
          JSON.stringify({ timestamp: Date.now(), data })
        );
      } catch (err) {
        // 3. Fallback to stale cache if rate-limited (403)
        const cachedRaw = localStorage.getItem(CACHE_KEY);
        if (cachedRaw) {
          const { data } = JSON.parse(cachedRaw);
          if (Array.isArray(data) && data.length > 0) {
            setRepos(data);
            setUsingCache(true);
            setLoading(false);
            return;
          }
        }
        setError(err.message || "Unable to load GitHub repositories.");
      } finally {
        setLoading(false);
      }
    };

    fetchRepos();
  }, []);

  return (
    <section id="github" className="max-w-6xl mx-auto px-4 sm:px-6 py-16">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-8 gap-4">
        <div>
          <span className="text-xs uppercase tracking-widest text-stone-500 dark:text-stone-400">
            Live API Feed {usingCache ? "• Cached" : ""}
          </span>
          <h2 className="font-serif-editorial text-3xl sm:text-4xl font-semibold text-stone-900 dark:text-stone-100">
            Recent GitHub Repositories
          </h2>
        </div>
        <a
          href="https://github.com/dre3amw3aver"
          target="_blank"
          rel="noopener noreferrer"
          className="text-sm underline underline-offset-4 text-stone-700 dark:text-stone-300 hover:text-stone-950 dark:hover:text-white"
        >
          View @dre3amw3aver on GitHub ↗
        </a>
      </div>

      {loading && (
        <div className="p-8 text-center rounded-2xl border border-dashed border-stone-400 dark:border-stone-700 text-stone-600 dark:text-stone-400">
          Fetching live repositories from GitHub...
        </div>
      )}

      {error && (
        <div className="p-6 rounded-2xl bg-rose-50 dark:bg-rose-950/40 border border-rose-300 dark:border-rose-800 text-rose-700 dark:text-rose-300 text-sm flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <span>{error}</span>
          <a
            href="https://github.com/dre3amw3aver?tab=repositories"
            target="_blank"
            rel="noopener noreferrer"
            className="px-4 py-1.5 rounded-full bg-rose-700 text-white text-xs font-medium shrink-0 hover:bg-rose-800 transition"
          >
            Open GitHub Profile ↗
          </a>
        </div>
      )}

      {!loading && !error && (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {repos.map(({ id, name, description, html_url, language, stargazers_count }) => (
            <a
              key={id}
              href={html_url}
              target="_blank"
              rel="noopener noreferrer"
              className="p-5 rounded-xl bg-white dark:bg-stone-900 border border-stone-300/80 dark:border-stone-800 hover:border-stone-600 dark:hover:border-stone-500 transition flex flex-col justify-between gap-4 shadow-xs"
            >
              <div>
                <div className="flex items-center justify-between gap-2 mb-2">
                  <h3 className="font-semibold text-stone-900 dark:text-stone-100 truncate">
                    {name}
                  </h3>
                  <span className="text-xs text-stone-500 dark:text-stone-400">
                    ★ {stargazers_count}
                  </span>
                </div>
                <p className="text-xs text-stone-600 dark:text-stone-400 line-clamp-2 leading-relaxed">
                  {description || "Repository built and maintained by Julianne A. Bandolon."}
                </p>
              </div>

              <div className="flex items-center justify-between text-[11px] text-stone-500 dark:text-stone-400 pt-2 border-t border-stone-200/70 dark:border-stone-800">
                <span>{language || "Web / Code"}</span>
                <span>Open Repo ↗</span>
              </div>
            </a>
          ))}
        </div>
      )}
    </section>
  );
}