import fs from "node:fs";
import path from "node:path";

const OWNER = "erikpuw";
const REPOS = [
  "puw_notch",
  "puwbar",
  "puwpet",
  "puwdesk",
  "lenovo-toolkit",
  "puwvga",
  "puw-player",
];

const OUT_PATH = path.resolve("stats.json");
const headers = {
  Accept: "application/vnd.github+json",
  "User-Agent": "erikpuw-website-stats",
};
if (process.env.GITHUB_TOKEN) {
  headers.Authorization = `Bearer ${process.env.GITHUB_TOKEN}`;
}

async function githubGet(apiPath) {
  const res = await fetch(`https://api.github.com${apiPath}`, {
    headers,
    signal: AbortSignal.timeout(15000),
  });
  if (res.status === 404) return [];
  if (!res.ok) {
    throw new Error(`GitHub API ${apiPath} returned ${res.status}`);
  }
  return await res.json();
}

async function fetchRepoCounts() {
  const list = await githubGet(`/users/${OWNER}/repos?per_page=100`);
  const map = new Map();
  for (const r of list) {
    map.set(r.name, {
      stars: Number(r.stargazers_count) || 0,
      forks: Number(r.forks_count) || 0,
    });
  }
  return map;
}

async function fetchReleaseInfo(repo) {
  const releases = [];
  for (let page = 1; page <= 5; page += 1) {
    const batch = await githubGet(`/repos/${OWNER}/${repo}/releases?per_page=100&page=${page}`);
    if (!Array.isArray(batch)) break;
    releases.push(...batch.filter((r) => !r.draft));
    if (batch.length < 100) break;
  }
  if (releases.length === 0) {
    return { hasRelease: false, version: null, downloads: 0 };
  }
  const latest = releases.find((r) => !r.prerelease) || releases[0];
  const downloads = releases
    .flatMap((r) => r.assets || [])
    .reduce((sum, a) => sum + (Number(a.download_count) || 0), 0);
  return {
    hasRelease: true,
    version: latest.tag_name || null,
    downloads,
  };
}

async function main() {
  const counts = await fetchRepoCounts();
  const repos = {};
  let totalStars = 0;
  let totalForks = 0;
  let totalDownloads = 0;

  for (const repo of REPOS) {
    const c = counts.get(repo) || { stars: 0, forks: 0 };
    const rel = await fetchReleaseInfo(repo);
    repos[repo] = {
      stars: c.stars,
      forks: c.forks,
      downloads: rel.downloads,
      hasRelease: rel.hasRelease,
      version: rel.version,
    };
    totalStars += c.stars;
    totalForks += c.forks;
    totalDownloads += rel.downloads;
  }

  const nextCore = {
    totals: {
      stars: totalStars,
      forks: totalForks,
      downloads: totalDownloads,
    },
    repos,
  };

  if (fs.existsSync(OUT_PATH)) {
    try {
      const prev = JSON.parse(fs.readFileSync(OUT_PATH, "utf8"));
      const prevCore = { totals: prev.totals, repos: prev.repos };
      if (JSON.stringify(prevCore) === JSON.stringify(nextCore)) {
        console.log("stats.json unchanged:", nextCore.totals);
        return;
      }
    } catch {
      // Ghi đè lại nếu tệp cũ hỏng.
    }
  }

  const payload = {
    updatedAt: new Date().toISOString(),
    ...nextCore,
  };
  fs.writeFileSync(OUT_PATH, `${JSON.stringify(payload, null, 2)}\n`, "utf8");
  console.log("stats.json updated:", payload.totals);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
