(() => {
  const root = document.documentElement;
  const themeButton = document.querySelector('#theme-toggle');
  const langButton = document.querySelector('#lang-toggle');
  const filterBar = document.querySelector('#project-filters');
  const filterIndicator = filterBar?.querySelector?.('.filter-indicator') || document.querySelector('.filter-indicator');
  const mainEl = document.querySelector('main');
  const projectsCount = document.querySelector('#projects-count');
  const projectGrid = document.querySelector('#project-grid');
  const filterIds = ['all', 'ai', 'custom', 'entertainment', 'tools'];
  let activeFilter = 'all';
  const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
  const finePointer = matchMedia('(hover: hover) and (pointer: fine)');
  const mobileSheetQuery = matchMedia('(max-width: 767px)');
  const dialog = document.querySelector('#project-dialog');
  const closeButton = document.querySelector('#dialog-close');
  const projectCards = Array.from(document.querySelectorAll('.project-card'));
  const motionTokens = getComputedStyle(root);
  const easeOut = motionTokens.getPropertyValue('--ease-out').trim() || 'cubic-bezier(0.22, 1, 0.36, 1)';
  const easeSpring = motionTokens.getPropertyValue('--ease-spring').trim() || 'cubic-bezier(0.16, 1, 0.3, 1)';
  const detailDuration = Number.parseFloat(motionTokens.getPropertyValue('--duration-detail')) || 360;
  const dismissDuration = Number.parseFloat(motionTokens.getPropertyValue('--duration-dismiss')) || 240;
  const detailEase = motionTokens.getPropertyValue('--ease-detail').trim() || easeSpring;
  const dismissEase = motionTokens.getPropertyValue('--ease-dismiss').trim() || 'cubic-bezier(0.4, 0, 1, 1)';
  const reveals = new Map();
  const artworkCache = new Map();
  const releaseCache = new Map();
  const statsCache = new Map();
  let revealObserver = null;
  let dialogAnimation = null;
  let activeCard = null;
  let downloadRequest = 0;

  const copy = {
    vi: {
      title: 'erikpuw | Phần mềm cho Windows',
      metaDescription: 'Các dự án Windows của erikpuw: JARVIS, PUW Notch, Puw Player, Lenovo Toolkit, puwdesk, PuwBar và PuwVGA. Khám phá ứng dụng và mã nguồn trên GitHub.',
      skipLink: 'Đến các dự án',
      wordmarkLabel: 'erikpuw, trang chủ',
      navLabel: 'Điều hướng chính',
      switchLang: 'Chuyển sang tiếng Anh',
      toLight: 'Chuyển sang giao diện sáng',
      toDark: 'Chuyển sang giao diện tối',
      eyebrow: 'Phần mềm cho Windows',
      heroTitle: 'Một góc làm việc tốt hơn.',
      heroDescription: 'AI, tùy biến Windows, giải trí và công cụ hệ thống của erikpuw.',
      heroOrigin: 'Phần mềm do người Việt Nam phát triển.',
      projectsTitle: 'Dự án của tôi',
      footerCopy: '© 2026 erikpuw. Bảo lưu mọi quyền.',
      filterLabel: 'Phân loại dự án',
      filters: {
        all: 'Tất cả',
        ai: 'AI',
        custom: 'Custom Windows',
        entertainment: 'Giải trí',
        tools: 'Công cụ',
      },
      dialogClose: 'Đóng chi tiết dự án',
      downloadWin: 'Tải cho Windows',
      viewReleases: 'Xem Releases',
      viewGithub: 'Xem trên GitHub',
      checkingRelease: 'Đang tìm bản phát hành mới nhất...',
      comingSoon: 'Sắp ra mắt',
      starsLabel: n => `${n} sao trên GitHub`,
      downloadsLabel: n => `${n} lượt tải`,
      starsText: n => `${n} sao`,
      downloadsText: n => `${n} lượt tải`,
      autoProjectFallback: 'Dự án Windows mới trên GitHub của erikpuw.',
      autoUnreleasedNote: 'Dự án đang được chuẩn bị phát hành. Thông tin chi tiết và bản tải ổn định sẽ tự động cập nhật khi có trên GitHub Releases.',
      unreleasedDefault: 'Chưa có bản phát hành để tải. Xem hướng dẫn cài đặt trên GitHub.',
      manualRelease: version => `${version}. Chọn tệp phù hợp trong Releases.`,
      unavailableRelease: 'Không kiểm tra được bản tải mới nhất. Mở Releases để xem các bản phát hành.',
      projects: {
        jarvis: {
          category: 'Trợ lý AI',
          description: 'Trợ lý AI với giọng nói tiếng Việt.',
        },
        notch: {
          category: 'Tiện ích desktop',
          description: 'Nhạc và tiện ích ngay trên desktop.',
        },
        player: {
          category: 'Âm nhạc',
          description: 'Nghe nhạc offline, lời chạy theo bài.',
        },
        toolkit: {
          category: 'Phần cứng',
          description: 'Nguồn, quạt và pin cho laptop Lenovo.',
        },
        puwdesk: {
          category: 'Hình nền động',
          description: 'Desktop của bạn sẽ là nơi trải nghiệm thư giãn',
          unreleased: 'Đang chuẩn bị phát hành. Bản tải sẽ xuất hiện khi có trên GitHub Releases.',
        },
        puwbar: {
          category: 'Thanh taskbar',
          description: 'Taskbar kính mờ nổi cho Windows 11, giữ nguyên mọi tính năng gốc.',
        },
        puwvga: {
          category: 'Đồ họa / GPU',
          description: 'Điều khiển toàn bộ VGA của 3 hãng lớn NVIDIA, AMD và Intel tại một nơi.',
        },
      },
    },
    en: {
      title: 'erikpuw | Windows Software',
      metaDescription: 'Windows software by erikpuw: JARVIS, PUW Notch, Puw Player, Lenovo Toolkit, puwdesk, PuwBar, and PuwVGA. Explore apps and source code on GitHub.',
      skipLink: 'Skip to projects',
      wordmarkLabel: 'erikpuw, home',
      navLabel: 'Main navigation',
      switchLang: 'Switch to Vietnamese',
      toLight: 'Switch to light theme',
      toDark: 'Switch to dark theme',
      eyebrow: 'Windows Software',
      heroTitle: 'A better workspace.',
      heroDescription: 'AI, Windows customization, entertainment, and system tools by erikpuw.',
      heroOrigin: 'Software built in Vietnam.',
      projectsTitle: 'My projects',
      footerCopy: '© 2026 erikpuw. All rights reserved.',
      filterLabel: 'Filter projects by category',
      filters: {
        all: 'All',
        ai: 'AI',
        custom: 'Custom Windows',
        entertainment: 'Entertainment',
        tools: 'Tools',
      },
      dialogClose: 'Close project details',
      downloadWin: 'Download for Windows',
      viewReleases: 'View Releases',
      viewGithub: 'View on GitHub',
      checkingRelease: 'Checking for the latest release...',
      comingSoon: 'Coming soon',
      starsLabel: n => `${n} GitHub stars`,
      downloadsLabel: n => `${n} downloads`,
      starsText: n => `${n} stars`,
      downloadsText: n => `${n} downloads`,
      autoProjectFallback: 'New Windows project by erikpuw on GitHub.',
      autoUnreleasedNote: 'This project is being prepared for release. Stable downloads will appear automatically once published on GitHub Releases.',
      unreleasedDefault: 'No release available yet. Check installation instructions on GitHub.',
      manualRelease: version => `${version}. Choose the right package in Releases.`,
      unavailableRelease: 'Could not check the latest download. Open Releases to view available builds.',
      projects: {
        jarvis: {
          category: 'AI Assistant',
          description: 'AI assistant with Vietnamese voice.',
          intro: 'A Windows assistant that connects to local language models for chat, lookup, and everyday tasks.',
          features: [
            'Vietnamese speech recognition and spoken replies.',
            'Personal document lookup powered by a local knowledge base.',
            'Per-user conversation history and access controls.',
          ],
          note: 'Requires configuring an AI model and runtime environment. See setup instructions in the repository.',
        },
        notch: {
          category: 'Desktop utility',
          description: 'Music and quick utilities right on your desktop.',
          intro: 'A compact notch for the Windows desktop that brings media controls and everyday tools into one place.',
          features: [
            'View now-playing tracks and control your music player.',
            'Quick access to weather, calendar, and desktop widgets.',
            'Expands smoothly from a compact pill into a utility panel.',
          ],
          note: 'Media playback control depends on the active player and Windows media integration.',
        },
        player: {
          category: 'Music',
          description: 'Offline music player with synced lyrics.',
          intro: 'A music player built for your local library. Add files or folders, build playlists, and listen your way.',
          features: [
            'Local library and playlists without moving original files.',
            'Synced lyrics from LRC files or optional LRCLIB lookup.',
            'Media key integration and seamless pairing with PUW Notch.',
          ],
          note: 'Plays offline. Online lyric lookup via LRCLIB requires internet and only runs when enabled.',
        },
        toolkit: {
          category: 'Hardware',
          description: 'Power, fans, and battery control for Lenovo laptops.',
          intro: 'A Rust utility for supported Lenovo Legion, LOQ, and IdeaPad Gaming laptops.',
          features: [
            'Switch power modes and monitor fans and thermal sensors.',
            'Manage charging limits and inspect battery health.',
            'Control lighting, Fn keys, and quick actions from the system tray.',
          ],
          note: 'Unofficial project, not affiliated with Lenovo. Hardware controls depend on device and firmware; read the guide before use.',
        },
        puwdesk: {
          category: 'Live wallpaper',
          description: 'Turn your desktop into a calm, living space.',
          unreleased: 'Preparing for release. Downloads will appear once published on GitHub Releases.',
          intro: 'An interactive live wallpaper for Windows, written in Rust. The Floating Sky Garden brings trees, flowers, clouds, and gentle motion to your desktop.',
          features: [
            'Reacts softly to pointer movement and shifts between day and night by local time.',
            'Automatically pauses when covered by maximized or fullscreen windows, lock screen, or display off.',
            'Vietnamese–English settings, reduced-motion support, and start with Windows.',
          ],
          note: 'Preparing for release on GitHub. The download button will activate automatically once published on GitHub Releases.',
          noteUnreleasedOnly: true,
        },
        puwbar: {
          category: 'Taskbar',
          description: 'Floating frosted glass taskbar for Windows 11, with native features intact.',
          intro: 'Splits the Windows 11 taskbar into rounded frosted-glass pills for apps, the System Tray, and Widgets — built in Rust + C++/WinRT as a single puwbar.exe.',
          features: [
            'Real-time backdrop blur via Windows.UI.Composition while keeping Explorer, Start menu, tray animations, and window previews intact.',
            'Adapts live across all 4 edges (Bottom / Top / Left / Right) and Left / Center alignment with VSync-locked 300ms slide animations.',
            'Single ~870 KB executable (~1.2 MB idle RAM), Vietnamese–English tray menu, Start with Windows, and clean restore on exit (Ctrl+Alt+F12).',
          ],
          note: 'Built for Windows 11 (x64), no Windhawk or Visual C++ Redistributable needed. Disable any active Windhawk taskbar mod before running.',
        },
        puwvga: {
          category: 'Graphics / GPU',
          description: 'Control GPUs from all three major makers — NVIDIA, AMD, and Intel — in one place.',
          intro: 'Unified GPU configuration control panel for Windows 10 and Windows 11, supporting Intel, NVIDIA, and AMD adapters in a single Rust executable.',
          features: [
            'Detects every GPU on single-GPU desktops and dual-GPU laptops, mapping each active display to its driving adapter.',
            'Adjusts brightness, contrast, gamma, Digital Vibrance / Saturation, hue, output color depth, VRR / G-SYNC / FreeSync, and MUX / Optimus modes.',
            'Configures vendor-native 3D and Video settings directly through driver libraries (ControlLib, nvapi64, atiadlxx) with no WebView or background service.',
          ],
          note: 'Available in both installer (setup) and portable builds for Windows x64 on GitHub Releases.',
        },
      },
    },
  };

  function getLang() {
    return root.dataset.lang === 'en' ? 'en' : 'vi';
  }
  function getStrings() {
    return copy[getLang()];
  }
  function setText(selector, value) {
    const el = document.querySelector(selector);
    if (el) el.textContent = value;
  }
  function setAttr(selector, attr, value) {
    const el = document.querySelector(selector);
    if (el) el.setAttribute(attr, value);
  }
  const autoProjects = new Map();
  function syncUnreleasedNote(release) {
    const details = document.querySelector('#dialog-details');
    if (!details) return;
    const note = typeof details.querySelector === 'function'
      ? details.querySelector('[data-unreleased-note]')
      : null;
    if (note) note.hidden = release.status !== 'unreleased';
  }
  function buildProjectDetails(id) {
    const auto = autoProjects.get(id);
    if (auto) {
      const t = getStrings();
      const intro = document.createElement('p');
      intro.textContent = auto.description || t.autoProjectFallback;
      const note = document.createElement('p');
      note.className = 'detail-note';
      note.dataset.unreleasedNote = 'true';
      note.textContent = t.autoUnreleasedNote;
      const cached = releaseCache.get(id);
      if (cached && cached.status !== 'unreleased') note.hidden = true;
      return [intro, note];
    }
    const lang = getLang();
    if (lang === 'en') {
      const info = copy.en.projects[id];
      if (info && info.intro) {
        const nodes = [];
        const intro = document.createElement('p');
        intro.textContent = info.intro;
        nodes.push(intro);
        if (Array.isArray(info.features) && info.features.length) {
          const list = document.createElement('ul');
          list.className = 'feature-list';
          for (const item of info.features) {
            const li = document.createElement('li');
            li.textContent = item;
            list.appendChild(li);
          }
          nodes.push(list);
        }
        if (info.note) {
          const note = document.createElement('p');
          note.className = 'detail-note';
          if (info.noteUnreleasedOnly) {
            note.dataset.unreleasedNote = 'true';
            const cached = releaseCache.get(id);
            if (cached && cached.status !== 'unreleased') note.hidden = true;
          }
          note.textContent = info.note;
          nodes.push(note);
        }
        return nodes;
      }
    }
    const template = document.querySelector(`#${id}-details`);
    return template ? [template.content.cloneNode(true)] : null;
  }
  function syncTheme() {
    const dark = root.dataset.theme !== 'light';
    const t = getStrings();
    const label = dark ? t.toLight : t.toDark;
    themeButton.setAttribute('aria-label', label);
    themeButton.title = label;
    const themeMeta = document.querySelector('meta[name="theme-color"]');
    if (themeMeta) themeMeta.content = getComputedStyle(root).getPropertyValue('--page').trim() || (dark ? '#0a0c10' : '#f5f5f7');
  }
  const CACHE_TTL = 30 * 60 * 1000;
  const REPOS_CACHE_TTL = 5 * 60 * 1000;
  function readStoredCache(key, allowStale = false, ttl = CACHE_TTL) {
    try {
      const raw = localStorage.getItem?.(key);
      if (!raw) return null;
      const parsed = JSON.parse(raw);
      if (!parsed || typeof parsed.ts !== 'number') return null;
      if (!allowStale && Date.now() - parsed.ts > ttl) return null;
      return parsed.data;
    } catch { return null; }
  }
  function writeStoredCache(key, data) {
    try { localStorage.setItem(key, JSON.stringify({ ts: Date.now(), data })); } catch { /* Ignore storage quota errors. */ }
  }
  function getFallbackRelease(card) {
    if (card.dataset.fallbackVersion) return { status: 'manual', version: card.dataset.fallbackVersion };
    if (card.dataset.fallbackStatus === 'unreleased') return { status: 'unreleased' };
    return null;
  }
  function formatCount(n, compact = true) {
    if (compact && n >= 1000) return `${(n / 1000).toFixed(n >= 10000 ? 0 : 1).replace(/\.0$/, '')}K`;
    return String(n);
  }
  function buildStatChip(iconClass, text, ariaLabel) {
    const chip = document.createElement('span');
    chip.className = 'stat-chip';
    chip.setAttribute('aria-label', ariaLabel);
    chip.title = ariaLabel;
    const icon = document.createElement('span');
    icon.className = `icon ${iconClass}`;
    icon.setAttribute('aria-hidden', 'true');
    chip.appendChild(icon);
    chip.appendChild(document.createTextNode(text));
    return chip;
  }
  function renderStats(container, stats, verbose) {
    if (!container) return;
    const nodes = [];
    const t = getStrings();
    if (stats && typeof stats.stars === 'number' && stats.stars > 0) {
      const n = formatCount(stats.stars, !verbose);
      nodes.push(buildStatChip('icon-star', verbose ? t.starsText(n) : n, t.starsLabel(stats.stars)));
    }
    if (stats && typeof stats.downloads === 'number' && stats.downloads > 0) {
      const n = formatCount(stats.downloads, !verbose);
      nodes.push(buildStatChip('icon-dl', verbose ? t.downloadsText(n) : n, t.downloadsLabel(stats.downloads)));
    }
    container.replaceChildren(...nodes);
    container.hidden = nodes.length === 0;
  }
  function updateProjectStats(card, patch) {
    const id = card?.dataset?.project;
    if (!id) return;
    const next = { ...(statsCache.get(id) || {}), ...patch };
    statsCache.set(id, next);
    if (activeCard === card && dialog.open) {
      renderStats(document.querySelector('#dialog-stats'), next, true);
    }
  }
  function readCachedTotalDownloads(id) {
    const v2 = readStoredCache(`erikpuw-dl-v2-${id}`, true);
    if (v2 && typeof v2.total === 'number') return v2;
    const legacy = readStoredCache(`erikpuw-dl-${id}`, true);
    if (typeof legacy === 'number') return { total: legacy };
    return null;
  }
  async function loadTotalDownloads(card) {
    if (typeof resolveTotalDownloads !== 'function') return;
    const id = card?.dataset?.project;
    if (!id) return;
    const cacheKey = `erikpuw-dl-v2-${id}`;
    const cached = readCachedTotalDownloads(id);
    if (cached && typeof cached.total === 'number') {
      updateProjectStats(card, { downloads: cached.total });
    }
    try {
      const repo = new URL(card.href).pathname.split('/').pop();
      const result = await resolveTotalDownloads(repo, { withEtag: true, etag: cached?.etag });
      if (result && result.status === 'ok' && typeof result.total === 'number') {
        writeStoredCache(cacheKey, { total: result.total, ...(result.etag ? { etag: result.etag } : {}) });
        updateProjectStats(card, { downloads: result.total });
      } else if (result && result.status === 'not-modified' && cached && typeof cached.total === 'number') {
        writeStoredCache(cacheKey, { ...cached, ...(result.etag ? { etag: result.etag } : {}) });
      } else if (typeof result === 'number') {
        writeStoredCache(cacheKey, { total: result });
        updateProjectStats(card, { downloads: result });
      }
    } catch { /* Keep cached download count when full list is unavailable. */ }
  }
  function getCachedRelease(id) {
    const inMemory = releaseCache.get(id);
    if (inMemory && inMemory.status !== 'unavailable') return inMemory;
    const stored = readStoredCache(`erikpuw-rel-${id}`, true);
    return (stored && stored.status !== 'unavailable') ? stored : null;
  }
  function renderCardVersion(card, release) {
    const badge = card.querySelector('.card-version');
    if (!badge) return;
    const id = card.dataset.project;
    const effective = (release && release.status !== 'unavailable')
      ? release
      : (getCachedRelease(id) || getFallbackRelease(card));
    if (!effective) return;
    if (effective.version) {
      badge.textContent = effective.version;
      badge.dataset.state = 'released';
      badge.hidden = false;
    } else if (effective.status === 'unreleased') {
      badge.textContent = getStrings().comingSoon;
      badge.dataset.state = 'unreleased';
      badge.hidden = false;
    }
  }
  async function loadCardVersion(card) {
    const id = card.dataset.project;
    if (!id) return;
    if (releaseCache.has(id)) {
      renderCardVersion(card, releaseCache.get(id));
      return;
    }
    const cachedTotal = readCachedTotalDownloads(id);
    if (cachedTotal && typeof cachedTotal.total === 'number' && cachedTotal.total > 0) {
      updateProjectStats(card, { downloads: cachedTotal.total });
    }
    const cached = getCachedRelease(id);
    if (cached) {
      renderCardVersion(card, cached);
      if (typeof cached.downloads === 'number' && cached.downloads > 0 && !statsCache.get(id)?.downloads) {
        updateProjectStats(card, { downloads: cached.downloads });
      }
      if (cached.status !== 'unreleased') loadTotalDownloads(card);
    }
    releaseCache.set(id, cached || null);
    try {
      const repo = new URL(card.href).pathname.split('/').pop();
      const release = await resolveLatestRelease(repo, cached?.etag ? { etag: cached.etag } : undefined);
      if (release?.status === 'not-modified' && cached) {
        const refreshed = { ...cached, ...(release.etag ? { etag: release.etag } : {}) };
        releaseCache.set(id, refreshed);
        writeStoredCache(`erikpuw-rel-${id}`, refreshed);
        renderCardVersion(card, refreshed);
      } else if (release && release.status !== 'unavailable' && release.status !== 'not-modified') {
        releaseCache.set(id, release);
        writeStoredCache(`erikpuw-rel-${id}`, release);
        renderCardVersion(card, release);
        if (typeof release.downloads === 'number' && release.downloads > 0 && !statsCache.get(id)?.downloads) {
          updateProjectStats(card, { downloads: release.downloads });
        }
        if (release.status !== 'unreleased' && (!cached || cached.status === 'unreleased')) {
          loadTotalDownloads(card);
        }
      } else {
        if (!cached) releaseCache.delete(id);
        renderCardVersion(card, cached || null);
      }
    } catch {
      if (!cached) releaseCache.delete(id);
      renderCardVersion(card, cached || null);
    }
  }
  function syncLang() {
    const lang = getLang();
    const t = copy[lang];
    root.lang = lang;
    root.dataset.lang = lang;
    if (typeof document.title === 'string') document.title = t.title;
    const descMeta = document.querySelector('meta[name="description"]');
    if (descMeta) descMeta.content = t.metaDescription;
    setText('.skip-link', t.skipLink);
    setAttr('.wordmark', 'aria-label', t.wordmarkLabel);
    setAttr('.nav-glass', 'aria-label', t.navLabel);
    if (langButton) {
      langButton.setAttribute('aria-label', t.switchLang);
      langButton.title = t.switchLang;
      langButton.setAttribute('aria-pressed', String(lang === 'en'));
    }
    setText('.eyebrow', t.eyebrow);
    setText('#hero-title', t.heroTitle);
    setText('#hero-desc-main', t.heroDescription);
    setText('#hero-desc-origin', t.heroOrigin);
    setText('#projects-title', t.projectsTitle);
    setText('#footer-copy', t.footerCopy);
    setAttr('#project-filters', 'aria-label', t.filterLabel);
    for (const key of filterIds) setText(`#filter-${key}`, t.filters[key]);
    setAttr('#dialog-close', 'aria-label', t.dialogClose);
    setText('#dialog-repo-label', t.viewGithub);
    projectCards.forEach(card => {
      const info = t.projects[card.dataset.project];
      if (!info) return;
      const cat = card.querySelector('.project-category');
      const desc = card.querySelector('p');
      if (cat) cat.textContent = info.category;
      if (desc) desc.textContent = info.description;
      renderCardVersion(card, releaseCache.get(card.dataset.project));
    });
    syncTheme();
    syncIndicator(filterBar, filterIndicator, document.querySelector(`#filter-${activeFilter}`));
    if (activeCard && dialog.open) {
      document.querySelector('#dialog-description').textContent = activeCard.querySelector('p').textContent;
      document.querySelector('#dialog-category').textContent = activeCard.querySelector('.project-category').textContent;
      renderStats(document.querySelector('#dialog-stats'), statsCache.get(activeCard.dataset.project), true);
      const details = buildProjectDetails(activeCard.dataset.project);
      if (details) document.querySelector('#dialog-details').replaceChildren(...details);
      updateDownload(activeCard);
    }
  }
  function syncIndicator(container, indicator, activeBtn) {
    if (!container || !indicator || !activeBtn) return;
    if (typeof activeBtn.offsetLeft !== 'number' || typeof activeBtn.offsetWidth !== 'number' || activeBtn.offsetWidth <= 0) return;
    indicator.style.width = `${activeBtn.offsetWidth}px`;
    indicator.style.transform = `translateX(${activeBtn.offsetLeft}px)`;
    container.classList.add('has-indicator');
  }
  function applyFilter(next, { animate = true } = {}) {
    const canFlip = animate && !reducedMotion.matches && projectCards.every(c => typeof c.getBoundingClientRect === 'function' && typeof c.animate === 'function');
    const beforeRects = new Map();
    if (canFlip) {
      for (const card of projectCards) {
        if (!card.hidden) beforeRects.set(card, card.getBoundingClientRect());
      }
    }
    activeFilter = filterIds.includes(next) ? next : 'all';
    let visible = 0;
    projectCards.forEach(card => {
      const match = activeFilter === 'all' || card.dataset.group === activeFilter;
      card.hidden = !match;
      if (match) visible += 1;
    });
    if (projectGrid) {
      if (activeFilter === 'all') {
        delete projectGrid.dataset.filtered;
        delete projectGrid.dataset.count;
      } else {
        projectGrid.dataset.filtered = 'true';
        projectGrid.dataset.count = String(visible);
      }
    }
    for (const key of filterIds) {
      const btn = document.querySelector(`#filter-${key}`);
      if (btn) btn.setAttribute('aria-pressed', String(key === activeFilter));
    }
    if (projectsCount) projectsCount.textContent = String(visible);
    const activeBtn = document.querySelector(`#filter-${activeFilter}`);
    syncIndicator(filterBar, filterIndicator, activeBtn);
    if (animate && typeof activeBtn?.scrollIntoView === 'function') {
      activeBtn.scrollIntoView({ behavior: reducedMotion.matches ? 'auto' : 'smooth', inline: 'center', block: 'nearest' });
    }
    if (canFlip) {
      let enterIndex = 0;
      for (const card of projectCards) {
        if (card.hidden) continue;
        const prev = beforeRects.get(card);
        if (prev) {
          const curr = card.getBoundingClientRect();
          const dx = prev.left - curr.left;
          const dy = prev.top - curr.top;
          if (Math.abs(dx) > 1 || Math.abs(dy) > 1) {
            card.animate(
              [{ transform: `translate(${dx}px, ${dy}px)` }, { transform: 'translate(0px, 0px)' }],
              { duration: 360, easing: easeOut }
            );
          }
        } else {
          card.animate(
            [{ opacity: 0, transform: 'translateY(16px) scale(0.96)' }, { opacity: 1, transform: 'translateY(0px) scale(1)' }],
            { duration: 340, delay: enterIndex * 45, easing: easeSpring, fill: 'backwards' }
          );
          enterIndex += 1;
        }
      }
    }
  }
  if (filterBar) {
    filterBar.hidden = false;
    for (const key of filterIds) {
      const btn = document.querySelector(`#filter-${key}`);
      if (btn) btn.addEventListener('click', () => applyFilter(key));
    }
  }
  themeButton.hidden = false;
  if (langButton) {
    langButton.hidden = false;
    langButton.addEventListener('click', () => {
      root.dataset.lang = getLang() === 'en' ? 'vi' : 'en';
      try { localStorage.setItem('erikpuw-lang', root.dataset.lang); } catch { /* Language toggle still works without storage. */ }
      syncLang();
      if (!reducedMotion.matches && typeof mainEl?.animate === 'function') {
        mainEl.animate([{ opacity: .72 }, { opacity: 1 }], { duration: 180, easing: easeOut });
      }
    });
  }
  syncLang();
  applyFilter('all', { animate: false });
  themeButton.addEventListener('click', () => {
    if (!reducedMotion.matches) {
      root.classList.add('theme-transitioning');
      if (typeof setTimeout === 'function') {
        setTimeout(() => root.classList.remove('theme-transitioning'), 320);
      }
    }
    const dark = root.dataset.theme !== 'light';
    root.dataset.theme = dark ? 'light' : 'dark';
    try { localStorage.setItem('erikpuw-theme', root.dataset.theme); } catch { /* Theme changes still work without storage. */ }
    syncTheme();
  });
  if (typeof addEventListener === 'function') {
    addEventListener('resize', () => {
      syncIndicator(filterBar, filterIndicator, document.querySelector(`#filter-${activeFilter}`));
    }, { passive: true });
  }
  function getProjectArtwork(card, priority) {
    const id = card.dataset.project;
    const cached = artworkCache.get(id);
    if (cached) {
      if (priority === 'high') cached.fetchPriority = 'high';
      return cached;
    }
    const art = document.createElement('img');
    art.alt = '';
    art.width = 800;
    art.height = 1000;
    art.decoding = 'async';
    art.fetchPriority = priority;
    art.src = `assets/detail-${id}.webp`;
    artworkCache.set(id, art);
    if (typeof art.decode === 'function') {
      art.decode().catch(() => {
        if (artworkCache.get(id) === art) artworkCache.delete(id);
      });
    }
    return art;
  }
  if (typeof IntersectionObserver === 'function') {
    const imageObserver = new IntersectionObserver(entries => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        getProjectArtwork(entry.target, 'low');
        loadCardVersion(entry.target);
        imageObserver.unobserve(entry.target);
      }
    }, { rootMargin: '240px 0px' });
    projectCards.forEach(card => imageObserver.observe(card));
  }
  projectCards.forEach(card => {
    for (const type of ['pointerenter', 'pointerdown', 'focusin']) {
      card.addEventListener(type, () => {
        reveals.get(card)?.finish();
        getProjectArtwork(card, 'high');
      });
    }
    card.addEventListener('pointermove', event => {
      if (reducedMotion.matches || !finePointer.matches || typeof card.getBoundingClientRect !== 'function') return;
      const rect = card.getBoundingClientRect();
      if (!rect.width || !rect.height) return;
      const x = event.clientX - rect.left;
      const y = event.clientY - rect.top;
      card.style.setProperty('--spot-x', `${x.toFixed(1)}px`);
      card.style.setProperty('--spot-y', `${y.toFixed(1)}px`);
    });
  });
  if (!reducedMotion.matches && typeof IntersectionObserver === 'function' && projectCards.every(card => typeof card.animate === 'function')) {
    const pending = new Set(projectCards);
    revealObserver = new IntersectionObserver(entries => {
      let delay = 0;
      for (const entry of entries) {
        const card = entry.target;
        if (!entry.isIntersecting || !pending.delete(card)) continue;
        revealObserver.unobserve(card);
        if (reducedMotion.matches || card.matches(':focus-visible') || card.matches(':hover')) continue;
        const animation = card.animate(
          [{ opacity: 0, transform: 'translateY(22px) scale(0.97)' }, { opacity: 1, transform: 'translateY(0px) scale(1)' }],
          { duration: 480, delay, easing: easeSpring, fill: 'backwards' }
        );
        delay += 60;
        reveals.set(card, animation);
        animation.finished.catch(() => {}).finally(() => {
          if (reveals.get(card) === animation) reveals.delete(card);
          animation.cancel();
        });
      }
      if (!pending.size) revealObserver.disconnect();
    }, { threshold: .15 });
    projectCards.forEach(card => {
      revealObserver.observe(card);
    });
  }
  reducedMotion.addEventListener('change', () => {
    if (!reducedMotion.matches) return;
    revealObserver?.disconnect();
    reveals.forEach(animation => animation.finish());
    dialogAnimation?.finish();
  });
  // Keep ordinary repository links working on browsers without native dialogs.
  if (typeof dialog.showModal !== 'function') return;

  // Slide-over drawer on desktop and bottom sheet on mobile.
  function animateDialog(update, direction) {
    const current = dialog.open ? getComputedStyle(dialog) : null;
    const offscreen = mobileSheetQuery.matches ? 'translateY(100%)' : 'translateX(100%)';
    const from = direction === 'open'
      ? { transform: offscreen }
      : {
          transform: current?.transform && current.transform !== 'none' ? current.transform : 'translate3d(0, 0, 0)',
        };
    dialogAnimation?.cancel();
    dialogAnimation = null;
    if (direction === 'close') dialog.dataset.closing = 'true';
    else delete dialog.dataset.closing;
    if (reducedMotion.matches || typeof dialog.animate !== 'function') {
      dialog.dataset.motion = 'instant';
      update();
      return Promise.resolve();
    }
    dialog.dataset.motion = 'detail';
    const entering = direction === 'open';
    if (entering) {
      update();
      const content = document.querySelector('.dialog-content');
      if (content && Array.isArray(content.children)) {
        content.children.forEach((child, idx) => {
          if (typeof child?.animate === 'function') {
            child.animate(
              [{ opacity: 0, transform: 'translateY(10px)' }, { opacity: 1, transform: 'translateY(0px)' }],
              { duration: 260, delay: 70 + idx * 30, easing: easeSpring, fill: 'backwards' }
            );
          }
        });
      }
    }
    const to = entering ? { transform: 'translate3d(0, 0, 0)' } : { transform: offscreen };
    const animation = dialog.animate([from, to], {
      duration: entering ? detailDuration : dismissDuration,
      easing: entering ? detailEase : dismissEase, fill: 'both',
    });
    dialogAnimation = animation;
    return animation.finished.catch(() => {}).then(() => {
      if (dialogAnimation !== animation) return;
      if (!entering) update();
      dialogAnimation = null;
      animation.cancel();
    });
  }
  function applyDownloadState(card, effective) {
    const id = card.dataset.project;
    const download = document.querySelector('#dialog-download');
    const label = document.querySelector('#dialog-download-label');
    const status = document.querySelector('#dialog-download-status');
    syncUnreleasedNote(effective);
    const current = getStrings();
    download.removeAttribute('aria-busy');
    if (effective.status === 'unreleased') {
      download.setAttribute('aria-disabled', 'true');
      download.setAttribute('tabindex', '-1');
      download.removeAttribute('href');
      download.removeAttribute('title');
      label.textContent = current.downloadWin;
      const info = current.projects[id];
      status.textContent = getLang() === 'en'
        ? (info?.unreleased || current.unreleasedDefault)
        : (card.dataset.unreleasedMessage || info?.unreleased || current.unreleasedDefault);
      return;
    }
    download.href = effective.url || `${card.href}/releases/latest`;
    label.textContent = effective.status === 'download' ? current.downloadWin : current.viewReleases;
    if (effective.status === 'download') {
      status.textContent = `${effective.version} · ${effective.filename}`;
      download.title = `${effective.version} — ${effective.filename}`;
    } else if (effective.status === 'manual') {
      status.textContent = current.manualRelease(effective.version);
      download.removeAttribute('title');
    } else {
      status.textContent = current.unavailableRelease;
      download.removeAttribute('title');
    }
    download.removeAttribute('aria-disabled');
    download.removeAttribute('tabindex');
  }
  async function updateDownload(card) {
    const request = ++downloadRequest;
    const t = getStrings();
    const download = document.querySelector('#dialog-download');
    const label = document.querySelector('#dialog-download-label');
    const status = document.querySelector('#dialog-download-status');
    const repo = new URL(card.href).pathname.split('/').pop();
    const id = card.dataset.project;
    const cached = getCachedRelease(id);
    if (cached && (cached.status === 'download' || cached.status === 'manual')) {
      applyDownloadState(card, cached);
    } else {
      download.setAttribute('aria-disabled', 'true');
      download.setAttribute('aria-busy', 'true');
      download.setAttribute('tabindex', '-1');
      download.removeAttribute('href');
      download.removeAttribute('title');
      label.textContent = t.downloadWin;
      status.textContent = t.checkingRelease;
    }
    if (!cached || cached.status !== 'unreleased') loadTotalDownloads(card);
    const release = await resolveLatestRelease(repo, cached?.etag ? { etag: cached.etag } : undefined);
    let effective = release;
    if (release?.status === 'not-modified' && cached) {
      effective = { ...cached, ...(release.etag ? { etag: release.etag } : {}) };
      releaseCache.set(id, effective);
      writeStoredCache(`erikpuw-rel-${id}`, effective);
    } else if (release && release.status !== 'unavailable' && release.status !== 'not-modified') {
      releaseCache.set(id, release);
      writeStoredCache(`erikpuw-rel-${id}`, release);
      if (typeof release.downloads === 'number' && release.downloads > 0 && !statsCache.get(id)?.downloads) {
        updateProjectStats(card, { downloads: release.downloads });
      }
      if (release.status !== 'unreleased' && cached?.status === 'unreleased') loadTotalDownloads(card);
    } else if (cached) {
      effective = cached;
    }
    renderCardVersion(card, effective);
    if (activeCard !== card || request !== downloadRequest) return;
    applyDownloadState(card, effective);
  }
  function openProject(card) {
    const details = buildProjectDetails(card.dataset.project);
    if (activeCard && !dialog.open) activeCard = null;
    if (activeCard || !details) return;
    activeCard = card;
    document.querySelector('#dialog-title').textContent = card.querySelector('h3').textContent;
    document.querySelector('#dialog-description').textContent = card.querySelector('p').textContent;
    document.querySelector('#dialog-category').textContent = card.querySelector('.project-category').textContent;
    const dialogLangs = document.querySelector('#dialog-langs');
    renderLangChips(dialogLangs, (card.dataset.langs || '').split(',').map(s => s.trim()).filter(Boolean));
    renderStats(document.querySelector('#dialog-stats'), statsCache.get(card.dataset.project), true);
    document.querySelector('#dialog-repository').href = card.href;
    const dialogArt = document.querySelector('#dialog-art');
    if (autoProjects.has(card.dataset.project)) {
      dialogArt.classList.add('dialog-art-auto');
      const mark = document.createElement('span');
      mark.className = 'icon icon-github';
      mark.setAttribute('aria-hidden', 'true');
      dialogArt.replaceChildren(mark);
    } else {
      dialogArt.classList.remove('dialog-art-auto');
      const art = getProjectArtwork(card, 'high');
      dialogArt.replaceChildren(art);
    }
    document.querySelector('#dialog-details').replaceChildren(...details);
    updateDownload(card);
    animateDialog(() => {
      dialog.showModal();
      root.classList.add('dialog-open');
    }, 'open');
  }
  function closeProject() {
    if (!dialog.open || !activeCard) return;
    if (dialog.dataset.closing) return;
    const card = activeCard;
    animateDialog(() => {
      dialog.close();
      root.classList.remove('dialog-open');
      activeCard = null;
      card.focus({ preventScroll: true });
    }, 'close');
  }
  function bindCardInteractions(card) {
    card.addEventListener('click', event => {
      if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      event.preventDefault();
      openProject(card);
    });
    card.setAttribute('aria-haspopup', 'dialog');
  }
  projectCards.forEach(bindCardInteractions);
  const langMeta = {
    rust: { label: 'Rust', icon: 'rust' },
    python: { label: 'Python', icon: 'python' },
    dart: { label: 'Dart', icon: 'dart' },
    typescript: { label: 'TypeScript', icon: 'ts' },
    slint: { label: 'Slint', icon: 'slint' },
    cpp: { label: 'C++', icon: 'cpp' },
    'c++': { label: 'C++', icon: 'cpp' },
  };
  function renderLangChips(container, langs) {
    if (!container) return;
    const nodes = [];
    for (const raw of langs) {
      const key = raw.toLowerCase();
      const meta = langMeta[key];
      const chip = document.createElement('span');
      chip.className = 'lang-chip';
      if (meta?.icon) {
        const icon = document.createElement('span');
        icon.className = `lang-icon icon-lang-${meta.icon}`;
        icon.setAttribute('aria-hidden', 'true');
        chip.appendChild(icon);
      }
      chip.appendChild(document.createTextNode(meta?.label || raw));
      nodes.push(chip);
    }
    container.replaceChildren(...nodes);
  }
  function inferRepoGroup(repo) {
    const text = `${repo.name} ${repo.description || ''} ${(repo.topics || []).join(' ')}`.toLowerCase();
    if (/\b(ai|llm|voice|assistant|jarvis|chat)\b/.test(text)) return 'ai';
    if (/\b(music|player|audio|video|media|game)\b/.test(text)) return 'entertainment';
    if (/\b(taskbar|notch|desktop|wallpaper|bar|theme|dock|custom)\b/.test(text)) return 'custom';
    return 'tools';
  }
  function createAutoProjectCard(repo) {
    const slug = repo.name.toLowerCase();
    const group = inferRepoGroup(repo);
    autoProjects.set(slug, { name: repo.name, description: repo.description || '', group });
    const card = document.createElement('a');
    card.className = 'project-card project-auto';
    card.dataset.project = slug;
    card.dataset.group = group;
    if (repo.language) card.dataset.langs = repo.language.toLowerCase();
    card.href = repo.html_url;
    card.target = '_blank';
    card.rel = 'noopener noreferrer';
    const art = document.createElement('div');
    art.className = 'project-art';
    art.setAttribute('aria-hidden', 'true');
    const cat = document.createElement('span');
    cat.className = 'project-category';
    cat.textContent = getStrings().filters[group];
    art.appendChild(cat);
    const copyWrap = document.createElement('div');
    copyWrap.className = 'project-copy';
    const titleRow = document.createElement('div');
    titleRow.className = 'card-title-row';
    const iconBox = document.createElement('span');
    iconBox.className = 'card-icon-box';
    iconBox.setAttribute('aria-hidden', 'true');
    const mark = document.createElement('span');
    mark.className = 'project-mark icon icon-github';
    iconBox.appendChild(mark);
    const h3 = document.createElement('h3');
    h3.textContent = repo.name;
    titleRow.append(iconBox, h3);
    const p = document.createElement('p');
    p.textContent = repo.description || getStrings().autoProjectFallback;
    const foot = document.createElement('span');
    foot.className = 'card-foot';
    const version = document.createElement('span');
    version.className = 'card-version';
    version.hidden = true;
    const arrow = document.createElement('span');
    arrow.className = 'card-arrow';
    arrow.setAttribute('aria-hidden', 'true');
    const arrowIcon = document.createElement('span');
    arrowIcon.className = 'icon icon-arrow-right';
    arrow.appendChild(arrowIcon);
    foot.append(version, arrow);
    copyWrap.append(titleRow, p, foot);
    card.append(art, copyWrap);
    return card;
  }
  async function discoverNewRepos() {
    if (typeof fetch !== 'function' || !projectGrid) return;
    const known = new Set(['erikpuw', 'erikpuw.github.io', ...projectCards.map(c => {
      try { return new URL(c.href).pathname.split('/').pop().toLowerCase(); } catch { return ''; }
    })]);
    const cachedRepos = readStoredCache('erikpuw-repos-v1', false, REPOS_CACHE_TTL);
    const controller = !cachedRepos && typeof AbortController === 'function' ? new AbortController() : null;
    const timer = controller ? setTimeout(() => controller.abort(), 8000) : null;
    try {
      let repos = cachedRepos;
      if (!repos) {
        const res = await fetch('https://api.github.com/users/erikpuw/repos?sort=updated&per_page=30', {
          headers: { Accept: 'application/vnd.github+json' },
          signal: controller?.signal,
        });
        if (!res.ok) return;
        repos = await res.json();
        if (Array.isArray(repos)) writeStoredCache('erikpuw-repos-v1', repos);
      }
      if (!Array.isArray(repos)) return;
      const bySlug = new Map();
      for (const c of projectCards) {
        try { bySlug.set(new URL(c.href).pathname.split('/').pop().toLowerCase(), c); } catch { /* ignore */ }
      }
      let added = false;
      for (const repo of repos) {
        if (!repo || typeof repo.name !== 'string') continue;
        const slug = repo.name.toLowerCase();
        const existingCard = bySlug.get(slug);
        if (existingCard) {
          if (typeof repo.stargazers_count === 'number' && repo.stargazers_count > 0) {
            updateProjectStats(existingCard, { stars: repo.stargazers_count });
          }
          continue;
        }
        if (repo.fork || repo.archived || repo.disabled) continue;
        if (known.has(slug)) continue;
        if (typeof repo.html_url !== 'string' || !repo.html_url.startsWith('https://github.com/erikpuw/')) continue;
        known.add(slug);
        const card = createAutoProjectCard(repo);
        projectGrid.appendChild(card);
        projectCards.push(card);
        bySlug.set(slug, card);
        bindCardInteractions(card);
        if (typeof repo.stargazers_count === 'number' && repo.stargazers_count > 0) {
          updateProjectStats(card, { stars: repo.stargazers_count });
        }
        loadCardVersion(card);
        added = true;
      }
      if (added) applyFilter(activeFilter);
    } catch { /* Keep curated projects unaffected when GitHub API is unreachable. */ } finally {
      if (timer) clearTimeout(timer);
    }
  }
  discoverNewRepos();
  closeButton.addEventListener('click', closeProject);
  dialog.addEventListener('close', () => {
    root.classList.remove('dialog-open');
    delete dialog.dataset.closing;
    activeCard = null;
  });
  dialog.addEventListener('cancel', event => {
    event.preventDefault();
    closeProject();
  });
  let pointerStartedOnBackdrop = false;
  dialog.addEventListener('pointerdown', event => {
    const rect = dialog.getBoundingClientRect();
    pointerStartedOnBackdrop = event.target === dialog &&
      (event.clientX < rect.left || event.clientX > rect.right || event.clientY < rect.top || event.clientY > rect.bottom);
  });
  dialog.addEventListener('click', event => {
    if (event.target === dialog && pointerStartedOnBackdrop) closeProject();
    pointerStartedOnBackdrop = false;
  });
})();
