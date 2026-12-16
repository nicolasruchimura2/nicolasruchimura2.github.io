import { useCallback, useEffect, useMemo, useState } from 'react';
import { FALLBACK_PROFILE, FALLBACK_REPOS } from '../data/githubFallback';
import { GITHUB_USERNAME, inferCategory, isMetaRepo } from '../data/projectMetadata';

const CACHE_KEY = `gh_portfolio_cache_v1_${GITHUB_USERNAME}`;
const CACHE_TTL_MS = 10 * 60 * 1000;

function readCache() {
  try {
    const raw = localStorage.getItem(CACHE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw);
    if (!parsed || !Array.isArray(parsed.repos) || !parsed.profile) return null;
    return parsed;
  } catch {
    return null;
  }
}

function writeCache(profile, repos) {
  try {
    localStorage.setItem(
      CACHE_KEY,
      JSON.stringify({
        profile,
        repos,
        fetchedAt: Date.now(),
      })
    );
  } catch {}
}

export function useGitHubData() {
  const [profile, setProfile] = useState(() => readCache()?.profile || FALLBACK_PROFILE);
  const [repos, setRepos] = useState(() => readCache()?.repos || FALLBACK_REPOS);
  const [source, setSource] = useState(() => (readCache() ? 'cached' : 'fallback'));
  const [loading, setLoading] = useState(false);
  const [lastSyncedAt, setLastSyncedAt] = useState(() => readCache()?.fetchedAt || null);
  const [error, setError] = useState(null);

  const fetchFromGitHub = useCallback(async (force = false) => {
    if (!force) {
      const cached = readCache();
      if (cached && Date.now() - cached.fetchedAt < CACHE_TTL_MS) {
        setProfile(cached.profile);
        setRepos(cached.repos);
        setSource('cached');
        setLastSyncedAt(cached.fetchedAt);
        return;
      }
    }

    setLoading(true);
    setError(null);

    try {
      const headers = { Accept: 'application/vnd.github+json' };
      const [profileRes, reposRes] = await Promise.all([
        fetch(`https://api.github.com/users/${GITHUB_USERNAME}`, { headers }),
        fetch(`https://api.github.com/users/${GITHUB_USERNAME}/repos?per_page=100&sort=pushed`, {
          headers,
        }),
      ]);

      if (!profileRes.ok || !reposRes.ok) {
        throw new Error(`GitHub API HTTP ${profileRes.status}/${reposRes.status}`);
      }

      const [profileData, reposData] = await Promise.all([profileRes.json(), reposRes.json()]);

      if (Array.isArray(reposData)) {
        const cleanProfile = {
          ...FALLBACK_PROFILE,
          ...profileData,
          name: profileData.name && profileData.name.includes(' ') ? profileData.name : 'Nicolas Uchimura',
        };
        setProfile(cleanProfile);
        setRepos(reposData);
        setSource('live');
        setLastSyncedAt(Date.now());
        writeCache(cleanProfile, reposData);
      }
    } catch (err) {
      setError(err?.message || 'Unable to reach GitHub API');
      const cached = readCache();
      setSource(cached ? 'cached' : 'fallback');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchFromGitHub(false);
  }, [fetchFromGitHub]);

  const enrichedRepos = useMemo(() => {
    return repos
      .filter((r) => !r.archived)
      .map((repo) => ({
        ...repo,
        category: inferCategory(repo),
        isMeta: isMetaRepo(repo),
      }))
      .sort((a, b) => new Date(b.pushed_at) - new Date(a.pushed_at));
  }, [repos]);

  const stats = useMemo(() => {
    const projectRepos = enrichedRepos.filter((r) => !r.isMeta);
    const langCounts = {};
    let totalStars = 0;

    for (const repo of enrichedRepos) {
      totalStars += repo.stargazers_count || 0;
      if (repo.language) {
        langCounts[repo.language] = (langCounts[repo.language] || 0) + 1;
      }
    }

    const totalWithLang = Object.values(langCounts).reduce((sum, n) => sum + n, 0) || 1;
    const languages = Object.entries(langCounts)
      .sort((a, b) => b[1] - a[1])
      .map(([name, count]) => ({
        name,
        count,
        percent: Math.round((count / totalWithLang) * 100),
      }));

    const latestPush = enrichedRepos[0]?.pushed_at || null;

    return {
      totalRepos: enrichedRepos.length,
      projectCount: projectRepos.length,
      totalStars,
      languages,
      latestPush,
    };
  }, [enrichedRepos]);

  return {
    profile,
    repos: enrichedRepos,
    stats,
    source,
    loading,
    error,
    lastSyncedAt,
    refresh: () => fetchFromGitHub(true),
  };
}
