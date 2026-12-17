import type { Library } from '../data/libraries';

export interface LibraryStats {
  version: string;
  /** Undefined when GitHub could not be reached; the UI hides the count. */
  stars?: number;
}

const TIMEOUT_MS = 8000;

async function fetchWithTimeout(url: string, init: RequestInit = {}): Promise<Response> {
  return fetch(url, { ...init, signal: AbortSignal.timeout(TIMEOUT_MS) });
}

/**
 * Reads the latest release from the artifact's maven-metadata.xml on repo1.
 * This is more reliable than the Central search API, which is often slow.
 */
async function latestMavenVersion(lib: Library): Promise<string | undefined> {
  const path = `${lib.groupId.replaceAll('.', '/')}/${lib.artifactId}`;
  try {
    const res = await fetchWithTimeout(`https://repo1.maven.org/maven2/${path}/maven-metadata.xml`);
    if (!res.ok) return undefined;
    const xml = await res.text();
    return xml.match(/<release>([^<]+)<\/release>/)?.[1] ?? xml.match(/<latest>([^<]+)<\/latest>/)?.[1];
  } catch {
    return undefined;
  }
}

async function githubStars(repo: string): Promise<number | undefined> {
  const headers: Record<string, string> = {
    Accept: 'application/vnd.github+json',
    'User-Agent': 'jamoamo-dev-site-build',
  };
  // In GitHub Actions the workflow passes GITHUB_TOKEN to avoid the anonymous rate limit.
  const token = process.env.GITHUB_TOKEN;
  if (token) headers.Authorization = `Bearer ${token}`;
  try {
    const res = await fetchWithTimeout(`https://api.github.com/repos/jamoamo/${repo}`, { headers });
    if (!res.ok) return undefined;
    const body = (await res.json()) as { stargazers_count?: number };
    return body.stargazers_count;
  } catch {
    return undefined;
  }
}

/** Never throws: an outage of either API must not fail the build. */
export async function getLibraryStats(lib: Library): Promise<LibraryStats> {
  const [version, stars] = await Promise.all([latestMavenVersion(lib), githubStars(lib.repo)]);
  if (!version) console.warn(`[stats] Maven Central unreachable for ${lib.artifactId}; using fallback ${lib.fallbackVersion}`);
  if (stars === undefined) console.warn(`[stats] GitHub stars unavailable for ${lib.repo}`);
  return { version: version ?? lib.fallbackVersion, stars };
}
