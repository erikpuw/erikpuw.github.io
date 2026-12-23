async function resolveLatestRelease(repo, options = {}) {
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 8000);
  try {
    const headers = { Accept: 'application/vnd.github+json' };
    if (options && typeof options.etag === 'string' && options.etag) {
      headers['If-None-Match'] = options.etag;
    }
    const response = await fetch(`https://api.github.com/repos/erikpuw/${encodeURIComponent(repo)}/releases/latest`, {
      headers,
      cache: 'no-store',
      signal: controller.signal,
    });
    if (response.status === 304) {
      return { status: 'not-modified', etag: response.headers?.get?.('etag') || options.etag };
    }
    if (response.status === 404) return { status: 'unreleased' };
    if (!response.ok) throw new Error('Release lookup failed');
    const etag = response.headers?.get?.('etag') || undefined;
    const release = await response.json();
    if (!Array.isArray(release.assets) || typeof release.tag_name !== 'string' || release.draft || release.prerelease) {
      throw new Error('Invalid release metadata');
    }
    const files = release.assets.filter(asset => {
      if (!asset || asset.state !== 'uploaded' || typeof asset.name !== 'string' || !/\.(exe|msi|zip)$/i.test(asset.name)) return false;
      if (/(?:^|[-_.])(arm64|aarch64|source|sources|symbols|debug)(?:[-_.]|$)/i.test(asset.name)) return false;
      try {
        const url = new URL(asset.browser_download_url);
        return url.origin === 'https://github.com' && !url.username && !url.password &&
          url.pathname.startsWith(`/erikpuw/${repo}/releases/download/`);
      } catch { return false; }
    });
    const downloads = release.assets.reduce((sum, asset) => (
      sum + (typeof asset?.download_count === 'number' && asset.download_count > 0 ? asset.download_count : 0)
    ), 0);
    const executable = files.find(asset => asset.name.toLowerCase() === `${repo}.exe`.toLowerCase());
    const file = executable || (files.length === 1 ? files[0] : null);
    if (!file) return { status: 'manual', version: release.tag_name, downloads, ...(etag ? { etag } : {}) };
    return { status: 'download', version: release.tag_name, filename: file.name, url: file.browser_download_url, downloads, ...(etag ? { etag } : {}) };
  } catch {
    return { status: 'unavailable' };
  } finally {
    clearTimeout(timeout);
  }
}

async function resolveTotalDownloads(repo, options = {}) {
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 8000);
  const withEtag = Boolean(options && options.withEtag);
  try {
    const headers = { Accept: 'application/vnd.github+json' };
    if (withEtag && typeof options.etag === 'string' && options.etag) {
      headers['If-None-Match'] = options.etag;
    }
    const response = await fetch(`https://api.github.com/repos/erikpuw/${encodeURIComponent(repo)}/releases?per_page=100`, {
      headers,
      cache: 'no-store',
      signal: controller.signal,
    });
    if (withEtag && response.status === 304) {
      return { status: 'not-modified', etag: response.headers?.get?.('etag') || options.etag };
    }
    if (!response.ok) return null;
    const etag = response.headers?.get?.('etag') || undefined;
    const releases = await response.json();
    if (!Array.isArray(releases)) return null;
    let total = 0;
    for (const rel of releases) {
      if (!rel || rel.draft || !Array.isArray(rel.assets)) continue;
      for (const asset of rel.assets) {
        if (typeof asset?.download_count === 'number' && asset.download_count > 0) {
          total += asset.download_count;
        }
      }
    }
    if (withEtag) return { status: 'ok', total, ...(etag ? { etag } : {}) };
    return total;
  } catch {
    return null;
  } finally {
    clearTimeout(timeout);
  }
}
