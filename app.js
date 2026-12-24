(() => {
  const OWNER = "erikpuw";
  const STATS_CACHE = new Map();
  const STATS_REQUESTS = new Map();
  const STATS_LAST_ATTEMPT = new Map();

  const UI_TEXT = {
    vi: {
      download: "Tải xuống",
      comingSoon: "Sắp ra mắt",
      githubBtn: "GitHub",
      sourceBtn: "Xem trên GitHub",
      releasePageBtn: "Tải trên GitHub",
      starsLabel: "Stars",
      downloadsLabel: "Lượt tải",
      copyright: "© 2026 erikpuw. Bảo lưu mọi quyền.",
      themeLabel: "Đổi giao diện sáng tối",
    },
    en: {
      download: "Download",
      comingSoon: "Coming soon",
      githubBtn: "GitHub",
      sourceBtn: "View on GitHub",
      releasePageBtn: "Download on GitHub",
      starsLabel: "Stars",
      downloadsLabel: "Downloads",
      copyright: "© 2026 erikpuw. All rights reserved.",
      themeLabel: "Toggle light/dark theme",
    },
  };

  const HOME_TEXT = {
    vi: {
      eyebrow: "PHẦN MỀM CHO WINDOWS",
      line1: "Một góc làm việc",
      line2: "tốt hơn.",
      sub1: "AI, tùy biến Windows, giải trí và công cụ hệ thống của erikpuw.",
      sub2: "Phần mềm do người Việt Nam phát triển.",
    },
    en: {
      eyebrow: "SOFTWARE FOR WINDOWS",
      line1: "A better",
      line2: "workspace.",
      sub1: "AI, Windows customization, entertainment and system tools by erikpuw.",
      sub2: "Software built in Vietnam.",
    },
  };

  const HOME_SVG = `<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 10.5 12 3l9 7.5"/><path d="M5 9.5V20h5v-6h4v6h5V9.5"/></svg>`;

  const ALL_APPS = [
    {
      id: "home",
      isHome: true,
      dockLabel: "Home",
      accentLight: "#2563EB",
      accentDark: "#38BDF8",
      softLight: "rgba(37, 99, 235, 0.12)",
      softDark: "rgba(56, 189, 248, 0.16)",
      tintLight: "#F4F7FC",
      tintDark: "#090D16",
    },
    {
      id: "puw_notch",
      repo: "puw_notch",
      version: "v1.0.43",
      hasRelease: true,
      name: "PUW Notch",
      dockLabel: "PUW Notch",
      icon: "icons/puw-notch.png",
      accentLight: "#2563EB",
      accentDark: "#60A5FA",
      softLight: "rgba(37, 99, 235, 0.12)",
      softDark: "rgba(96, 165, 250, 0.16)",
      tintLight: "#F2F6FC",
      tintDark: "#090D16",
      vi: {
        line1: "Chiếc notch kiểu Dynamic Island",
        line2: "cho Windows.",
        intro: "Nhạc, việc cần làm, thông báo, thời tiết, lịch và một chú robot nhỏ nằm gọn ở mép trên màn hình. Miễn phí, mã nguồn mở, viết bằng Rust.",
      },
      en: {
        line1: "A Dynamic Island-style notch",
        line2: "for Windows.",
        intro: "Music, tasks, notifications, weather, a calendar, and a small robot tucked into the top edge of your screen. Free, open source, written in Rust.",
      },
      media: [
        { labelVi: "Music", labelEn: "Music", src: "media/notch-1.webp", video: "media/notch-1.mp4" },
        { labelVi: "7.3 MB", labelEn: "7.3 MB", src: "media/notch-2.webp", video: "media/notch-2.mp4" },
        { labelVi: "LocalSend", labelEn: "LocalSend", src: "media/notch-3.webp", video: "media/notch-3.mp4" },
        { labelVi: "Cảm xúc", labelEn: "Feelings", src: "media/notch-4.webp", video: "media/notch-4.mp4" },
        { labelVi: "Agent", labelEn: "Agent", src: "media/notch-5.webp", video: "media/notch-5.mp4" },
      ],
    },
    {
      id: "jarvis-windows",
      repo: "jarvis-windows",
      hidden: true,
      version: "",
      hasRelease: false,
      name: "JARVIS",
      dockLabel: "JARVIS",
      icon: "icons/jarvis.png",
      accentLight: "#1F7A3E",
      accentDark: "#4ADE80",
      softLight: "rgba(31, 122, 62, 0.12)",
      softDark: "rgba(74, 222, 128, 0.15)",
      tintLight: "#EFF6EE",
      tintDark: "#09120D",
      vi: {
        line1: "Just A Rather Very",
        line2: "Intelligent System.",
        intro: "Trợ lý AI đa năng, giọng nói tiếng Việt, bảo mật đa người dùng và hoàn toàn cục bộ (Local-First).",
      },
      en: {
        line1: "Just A Rather Very",
        line2: "Intelligent System.",
        intro: "A versatile, local-first Vietnamese voice AI assistant with multi-user security and autonomous cognitive evolution.",
      },
      media: [{ labelVi: "Giao diện", labelEn: "Overview", src: "media/jarvis-1.webp" }],
    },
    {
      id: "puwbar",
      repo: "puwbar",
      version: "v1.0.27",
      hasRelease: true,
      name: "PuwBar",
      dockLabel: "PuwBar",
      icon: "icons/puwbar.png",
      accentLight: "#4F46E5",
      accentDark: "#818CF8",
      softLight: "rgba(79, 70, 229, 0.12)",
      softDark: "rgba(129, 140, 248, 0.16)",
      tintLight: "#F2F2FC",
      tintDark: "#0C0D18",
      vi: {
        line1: "Taskbar kính mờ nổi",
        line2: "cho Windows 11.",
        intro: "Tách thanh taskbar thành các cụm kính nổi bo góc cho ứng dụng, System Tray và Widgets. Bộ cài Windows dưới 1 MB, không cần công cụ MOD.",
      },
      en: {
        line1: "Floating frosted glass taskbar",
        line2: "for Windows 11.",
        intro: "Turns the taskbar into rounded floating glass pills for apps, the System Tray, and Widgets. Windows installer under 1 MB, no MOD tools needed.",
      },
      media: [
        {
          labelVi: "Liquid Glass",
          labelEn: "Liquid Glass",
          srcVi: "media/puwbar-5-vi.webp",
          srcEn: "media/puwbar-5-en.webp",
          src: "media/puwbar-5-en.webp",
        },
        {
          labelVi: "6 giao diện",
          labelEn: "6 XAML Styles",
          srcVi: "media/puwbar-styles-vi.webp?v=3",
          srcEn: "media/puwbar-styles-en.webp?v=2",
          src: "media/puwbar-styles-en.webp?v=2",
        },
        {
          labelVi: "Gộp & Tách",
          labelEn: "Merge & Split",
          srcVi: "media/puwbar-layout-vi.webp",
          srcEn: "media/puwbar-layout-en.webp",
          src: "media/puwbar-layout-en.webp",
        },
        {
          labelVi: "Start Menu",
          labelEn: "Start Menu",
          srcVi: "media/puwbar-start-vi.webp",
          srcEn: "media/puwbar-start-en.webp",
          src: "media/puwbar-start-en.webp",
        },
        {
          labelVi: "Tìm kiếm",
          labelEn: "Search",
          srcVi: "media/puwbar-search-vi.webp",
          srcEn: "media/puwbar-search-en.webp",
          src: "media/puwbar-search-en.webp",
        },
        {
          labelVi: "Control Center",
          labelEn: "Control Center",
          srcVi: "media/puwbar-control-vi.webp?v=2",
          srcEn: "media/puwbar-control-en.webp?v=2",
          src: "media/puwbar-control-en.webp?v=2",
        },
        {
          labelVi: "Thông báo & Lịch",
          labelEn: "Notifications",
          srcVi: "media/puwbar-notif-vi.webp",
          srcEn: "media/puwbar-notif-en.webp",
          src: "media/puwbar-notif-en.webp",
        },
        {
          labelVi: "Cài đặt",
          labelEn: "Settings",
          srcVi: "media/puwbar-settings-vi.webp",
          srcEn: "media/puwbar-settings-en.webp?v=2",
          src: "media/puwbar-settings-en.webp?v=2",
        },
      ],
    },
    {
      id: "puwvga",
      repo: "puwvga",
      version: "v1.0.3",
      hasRelease: true,
      name: "puwvga",
      dockLabel: "puwvga",
      icon: "icons/puwvga.png",
      accentLight: "#B45309",
      accentDark: "#FBBF24",
      softLight: "rgba(180, 83, 9, 0.12)",
      softDark: "rgba(251, 191, 36, 0.15)",
      tintLight: "#FBF5E9",
      tintDark: "#141009",
      vi: {
        line1: "Một bảng điều khiển cho cả",
        line2: "Intel, NVIDIA và AMD.",
        intro: "Màu sắc, độ phân giải, scaling, Display Mode (MUX) và thiết lập 3D của từng hãng, gom vào một cửa sổ. Viết bằng Rust, bộ cài ~2,3 MB, không WebView, không chạy nền.",
      },
      en: {
        line1: "One control panel for",
        line2: "Intel, NVIDIA and AMD.",
        intro: "Color, resolution, scaling, Display Mode (MUX) and each vendor's 3D settings, in a single window. Written in Rust, ~2.3 MB installer, no WebView, nothing left running in the background.",
      },
      media: [
        {
          labelVi: "Tổng quan",
          labelEn: "Dashboard",
          srcVi: "media/puwvga-overview-vi.webp",
          srcEn: "media/puwvga-overview-en.webp",
          src: "media/puwvga-overview-en.webp",
        },
        {
          labelVi: "Màu & Độ sáng",
          labelEn: "Color & Brightness",
          srcVi: "media/puwvga-color-vi.webp",
          srcEn: "media/puwvga-color-en.webp",
          src: "media/puwvga-color-en.webp",
        },
        {
          labelVi: "Màn hình & MUX",
          labelEn: "Display & MUX",
          srcVi: "media/puwvga-display-vi.webp",
          srcEn: "media/puwvga-display-en.webp",
          src: "media/puwvga-display-en.webp",
        },
        {
          labelVi: "3D & Video",
          labelEn: "3D & Video",
          srcVi: "media/puwvga-3d-vi.webp",
          srcEn: "media/puwvga-3d-en.webp",
          src: "media/puwvga-3d-en.webp",
        },
        {
          labelVi: "Cài đặt",
          labelEn: "Settings",
          srcVi: "media/puwvga-settings-vi.webp",
          srcEn: "media/puwvga-settings-en.webp",
          src: "media/puwvga-settings-en.webp",
        },
      ],
    },
    {
      id: "puw-player",
      repo: "puw-player",
      version: "v1.0.3",
      hasRelease: true,
      name: "Puw Player",
      dockLabel: "Puw Player",
      icon: "icons/puw-player.png",
      accentLight: "#E11D48",
      accentDark: "#FB7185",
      softLight: "rgba(225, 29, 72, 0.12)",
      softDark: "rgba(251, 113, 133, 0.16)",
      tintLight: "#FCF0F3",
      tintDark: "#150B0E",
      vi: {
        line1: "Trình nghe nhạc offline",
        line2: "cho Windows.",
        intro: "Puw Player phát nhạc có sẵn trên máy bạn. Không stream, không tài khoản, không thuê bao. Kết nối mạng duy nhất là tra lời bài hát (LRCLIB, mặc định tắt).",
      },
      en: {
        line1: "An offline music player",
        line2: "for Windows.",
        intro: "Puw Player plays music that is already on your computer. No streaming, no account, no subscription. The only network use is looking up lyrics (LRCLIB, off by default).",
      },
      media: [
        {
          labelVi: "Bài hát",
          labelEn: "Songs",
          srcVi: "media/player-songs-vi.webp",
          srcEn: "media/player-songs-en.webp",
          src: "media/player-songs-en.webp",
        },
        {
          labelVi: "Playlist",
          labelEn: "Playlist",
          srcVi: "media/player-playlist-vi.webp",
          srcEn: "media/player-playlist-en.webp",
          src: "media/player-playlist-en.webp",
        },
        {
          labelVi: "Lời bài hát",
          labelEn: "Lyrics",
          srcVi: "media/player-lyrics-vi.webp",
          srcEn: "media/player-lyrics-en.webp",
          src: "media/player-lyrics-en.webp",
        },
        {
          labelVi: "Cài đặt",
          labelEn: "Settings",
          srcVi: "media/player-settings-vi.webp",
          srcEn: "media/player-settings-en.webp",
          src: "media/player-settings-en.webp",
        },
      ],
    },
    {
      id: "lenovo-toolkit",
      repo: "lenovo-toolkit",
      version: "v1.0.4",
      hasRelease: true,
      name: "Lenovo Toolkit",
      dockLabel: "Lenovo Toolkit",
      icon: "icons/lenovo-toolkit.png",
      accentLight: "#0F766E",
      accentDark: "#2DD4BF",
      softLight: "rgba(15, 118, 110, 0.12)",
      softDark: "rgba(45, 212, 191, 0.15)",
      tintLight: "#ECF7F6",
      tintDark: "#091212",
      vi: {
        line1: "Ứng dụng nhỏ cho laptop",
        line2: "Lenovo trên Windows.",
        intro: "Chế độ nguồn, quạt và cảm biến, pin, đèn và phím Fn trong một cửa sổ nhẹ nằm ở khay hệ thống. Bản port Rust của LenovoLegionToolkit, bộ cài khoảng 6,4 MB, không cần .NET.",
      },
      en: {
        line1: "A small Windows app for",
        line2: "Lenovo laptops.",
        intro: "Power modes, fans and sensors, battery, lights and Fn keys in one light window that lives in the tray. A Rust port of LenovoLegionToolkit with a Slint interface, about 6.4 MB installer, no .NET.",
      },
      media: [
        {
          labelVi: "Nguồn & GPU",
          labelEn: "Power & GPU",
          srcVi: "media/lenovo-power-vi.webp",
          srcEn: "media/lenovo-power-en.webp",
          src: "media/lenovo-power-en.webp",
        },
        {
          labelVi: "Pin",
          labelEn: "Battery",
          srcVi: "media/lenovo-battery-vi.webp",
          srcEn: "media/lenovo-battery-en.webp",
          src: "media/lenovo-battery-en.webp",
        },
        {
          labelVi: "Thiết bị",
          labelEn: "Device",
          srcVi: "media/lenovo-device-vi.webp",
          srcEn: "media/lenovo-device-en.webp",
          src: "media/lenovo-device-en.webp",
        },
        {
          labelVi: "Cài đặt",
          labelEn: "Settings",
          srcVi: "media/lenovo-settings-vi.webp",
          srcEn: "media/lenovo-settings-en.webp",
          src: "media/lenovo-settings-en.webp",
        },
      ],
    },
    {
      id: "puwdesk",
      repo: "puwdesk",
      version: "v1.0.1",
      hasRelease: true,
      name: "puwdesk",
      dockLabel: "puwdesk",
      icon: "icons/puwdesk.png",
      accentLight: "#0E7490",
      accentDark: "#22D3EE",
      softLight: "rgba(14, 116, 144, 0.12)",
      softDark: "rgba(34, 211, 238, 0.15)",
      tintLight: "#ECF7FA",
      tintDark: "#091216",
      vi: {
        line1: "Hình nền động cho Windows,",
        line2: "khu vườn nổi trên mây.",
        intro: "Dùng theme Floating Garden, hoặc lấy video và ảnh của bạn làm hình nền. Viết bằng Rust, tự tạm dừng khi bạn chơi game hay mở cửa sổ toàn màn hình.",
      },
      en: {
        line1: "Live wallpapers for Windows,",
        line2: "garden above the clouds.",
        intro: "Use the Floating Garden theme, or set your own videos and pictures as the wallpaper. Written in Rust. It pauses by itself while you play a game or use a fullscreen window.",
      },
      media: [
        { labelVi: "Ban ngày", labelEn: "Day", src: "media/puwdesk-day.webp", video: "media/puwdesk-day.mp4" },
        { labelVi: "Ban đêm", labelEn: "Night", src: "media/puwdesk-night.webp", video: "media/puwdesk-night.mp4" },
        { labelVi: "Mưa", labelEn: "Rain", src: "media/puwdesk-rain.webp", video: "media/puwdesk-rain.mp4" },
        { labelVi: "Bão & Sét", labelEn: "Storm", src: "media/puwdesk-storm.webp", video: "media/puwdesk-storm.mp4" },
        {
          labelVi: "Video",
          labelEn: "Video",
          srcVi: "media/puwdesk-video-vi.webp",
          srcEn: "media/puwdesk-video-en.webp",
          src: "media/puwdesk-video-en.webp",
        },
        {
          labelVi: "Hình nền",
          labelEn: "Pictures",
          srcVi: "media/puwdesk-pictures-vi.webp",
          srcEn: "media/puwdesk-pictures-en.webp",
          src: "media/puwdesk-pictures-en.webp",
        },
        {
          labelVi: "Theme",
          labelEn: "Theme",
          srcVi: "media/puwdesk-theme-vi.webp",
          srcEn: "media/puwdesk-theme-en.webp",
          src: "media/puwdesk-theme-en.webp",
        },
        {
          labelVi: "Chung",
          labelEn: "General",
          srcVi: "media/puwdesk-general-vi.webp",
          srcEn: "media/puwdesk-general-en.webp",
          src: "media/puwdesk-general-en.webp",
        },
      ],
    },
  ];

  const APPS = ALL_APPS.filter((app) => !app.hidden);

  const dom = {
    root: document.documentElement,
    homeLink: document.getElementById("home-link"),
    langVi: document.getElementById("lang-vi"),
    langEn: document.getElementById("lang-en"),
    themeToggle: document.getElementById("theme-toggle"),
    homeHero: document.getElementById("home-hero"),
    homeSilk: document.getElementById("home-silk"),
    homeEyebrow: document.getElementById("home-eyebrow"),
    homeLine1: document.getElementById("home-line1"),
    homeLine2: document.getElementById("home-line2"),
    homeSub1: document.getElementById("home-sub1"),
    homeSub2: document.getElementById("home-sub2"),
    heroSplit: document.getElementById("hero-split"),
    heroCopy: document.getElementById("hero-copy"),
    appIconImg: document.getElementById("app-icon-img"),
    appName: document.getElementById("app-name"),
    headlineLine1: document.getElementById("headline-line1"),
    headlineLine2: document.getElementById("headline-line2"),
    heroIntro: document.getElementById("hero-intro"),
    btnDownload: document.getElementById("btn-download"),
    btnDownloadIcon: document.getElementById("btn-download-icon"),
    btnDownloadLabel: document.getElementById("btn-download-label"),
    btnGithub: document.getElementById("btn-github"),
    btnGithubLabel: document.getElementById("btn-github-label"),
    statStars: document.getElementById("stat-stars"),
    statStarsLabel: document.getElementById("stat-stars-label"),
    statDownloadsWrap: document.getElementById("stat-downloads-wrap"),
    statDownloads: document.getElementById("stat-downloads"),
    statDownloadsLabel: document.getElementById("stat-downloads-label"),
    bannerFrame: document.getElementById("banner-frame"),
    bannerMedia: document.getElementById("banner-media"),
    bannerVideo: document.getElementById("banner-video"),
    bannerTabs: document.getElementById("banner-tabs"),
    appDock: document.getElementById("app-dock"),
    footerCopy: document.getElementById("footer-copy"),
  };

  let activeIndex = 0;
  let activeMediaIndex = 0;
  let dockPill = null;
  let currentLang = safeGetStorage("site_lang") === "en" ? "en" : "vi";
  let currentTheme = safeGetStorage("site_theme") === "light" ? "light" : "dark";

  function safeGetStorage(key) {
    try {
      return window.localStorage.getItem(key);
    } catch {
      return null;
    }
  }

  function safeSetStorage(key, value) {
    try {
      window.localStorage.setItem(key, value);
    } catch {
      // Ignore storage errors
    }
  }

  function formatCount(num) {
    if (!Number.isFinite(num) || num < 0) return "—";
    if (num >= 1000) return `${(num / 1000).toFixed(num >= 10000 ? 0 : 1)}K`;
    return num.toLocaleString("en-US");
  }

  function applyPalette(app) {
    const isLight = currentTheme === "light";
    dom.root.style.setProperty("--accent", isLight ? app.accentLight : app.accentDark);
    dom.root.style.setProperty("--accent-soft", isLight ? app.softLight : app.softDark);
    dom.root.style.setProperty("--page-tint", isLight ? app.tintLight : app.tintDark);
  }

  function applyTheme(theme) {
    currentTheme = theme;
    dom.root.dataset.theme = theme;
    applyPalette(APPS[activeIndex]);
    safeSetStorage("site_theme", theme);
  }

  function applyLang(lang) {
    currentLang = lang;
    dom.root.lang = lang;
    dom.langVi.classList.toggle("is-active", lang === "vi");
    dom.langEn.classList.toggle("is-active", lang === "en");
    dom.langVi.setAttribute("aria-pressed", String(lang === "vi"));
    dom.langEn.setAttribute("aria-pressed", String(lang === "en"));
    dom.themeToggle.setAttribute("aria-label", UI_TEXT[lang].themeLabel);
    safeSetStorage("site_lang", lang);
    renderApp(null, false);
  }

  function pickDownloadAsset(assets) {
    if (!Array.isArray(assets) || assets.length === 0) return null;
    for (const ext of [".exe", ".msi", ".zip"]) {
      const match = assets.find(
        (asset) =>
          typeof asset.name === "string" &&
          asset.name.toLowerCase().endsWith(ext) &&
          typeof asset.browser_download_url === "string"
      );
      if (match) return match;
    }
    return null;
  }

  function formatDownloadLabel(version) {
    const base = UI_TEXT[currentLang].download;
    return version ? `${base} ${version}` : base;
  }

  function applyReleaseActions(hasRelease, version, url, repo) {
    const ui = UI_TEXT[currentLang];
    if (hasRelease) {
      const hasDirectDownload = Boolean(url);
      dom.btnDownload.className = hasDirectDownload ? "btn btn-primary" : "btn btn-secondary";
      dom.btnDownload.href = url || `https://github.com/${OWNER}/${repo}/releases`;
      dom.btnDownload.removeAttribute("aria-disabled");
      dom.btnDownloadIcon.style.display = hasDirectDownload ? "" : "none";
      dom.btnDownloadLabel.textContent = hasDirectDownload
        ? formatDownloadLabel(version)
        : ui.releasePageBtn;

      dom.btnGithub.className = "btn btn-secondary";
      dom.btnGithubLabel.textContent = ui.githubBtn;
      dom.statDownloadsWrap.hidden = false;
    } else {
      dom.btnDownload.className = "btn btn-soon";
      dom.btnDownload.removeAttribute("href");
      dom.btnDownload.setAttribute("aria-disabled", "true");
      dom.btnDownloadIcon.style.display = "none";
      dom.btnDownloadLabel.textContent = ui.comingSoon;

      dom.btnGithub.className = "btn btn-secondary";
      dom.btnGithubLabel.textContent = ui.sourceBtn;
      dom.statDownloadsWrap.hidden = true;
    }
  }

  const STATS_TTL_MS = 15 * 60 * 1000;
  const STATS_RETRY_DELAY_MS = 60 * 1000;

  function readStatsStorage(repo) {
    try {
      const raw = window.localStorage.getItem(`site_gh_stats_v1_${repo}`);
      if (!raw) return null;
      const parsed = JSON.parse(raw);
      if (!parsed || typeof parsed.ts !== "number" || !parsed.data) {
        return null;
      }
      return { data: parsed.data, fresh: Date.now() - parsed.ts <= STATS_TTL_MS };
    } catch {
      return null;
    }
  }

  function writeStatsStorage(repo, data) {
    try {
      window.localStorage.setItem(
        `site_gh_stats_v1_${repo}`,
        JSON.stringify({ ts: Date.now(), data })
      );
    } catch {
      // Ignore storage errors
    }
  }

  async function fetchAllReleases(repo, headers) {
    const all = [];
    for (let page = 1; page <= 5; page += 1) {
      const res = await fetch(
        `https://api.github.com/repos/${OWNER}/${repo}/releases?per_page=100&page=${page}`,
        { headers, signal: AbortSignal.timeout(10000) }
      );
      if (!res.ok) throw new Error(`GitHub releases returned ${res.status}`);
      const batch = await res.json();
      if (!Array.isArray(batch) || batch.length === 0) break;
      all.push(...batch);
      if (batch.length < 100) break;
    }
    return all;
  }

  async function hydrateGitHubStats(app, targetIndex) {
    const fallbackUrl = `https://github.com/${OWNER}/${app.repo}/releases`;
    const stored = readStatsStorage(app.repo);
    let info = STATS_CACHE.get(app.repo) || stored?.data || {
        hasRelease: Boolean(app.hasRelease),
        version: app.version || "",
        url: fallbackUrl,
        stars: null,
        downloads: null,
      };

    STATS_CACHE.set(app.repo, info);
    if (activeIndex === targetIndex) {
      applyReleaseActions(info.hasRelease, info.version, info.url, app.repo);
      dom.statStars.textContent = info.stars === null ? "—" : formatCount(info.stars);
      dom.statDownloads.textContent = info.downloads === null ? "—" : formatCount(info.downloads);
    }
    const lastAttempt = STATS_LAST_ATTEMPT.get(app.repo) || 0;
    if (stored?.fresh || STATS_REQUESTS.has(app.repo) || Date.now() - lastAttempt < STATS_RETRY_DELAY_MS) return;

    STATS_LAST_ATTEMPT.set(app.repo, Date.now());
    const request = (async () => {
      try {
        const headers = { Accept: "application/vnd.github+json" };
        const [repoRes, allReleases] = await Promise.all([
          fetch(`https://api.github.com/repos/${OWNER}/${app.repo}`, {
            headers,
            signal: AbortSignal.timeout(10000),
          }).catch(() => null),
          fetchAllReleases(app.repo, headers).catch(() => null),
        ]);

        const updated = { ...info };
        let repoUpdated = false;
        if (repoRes?.ok) {
          try {
            const repoData = await repoRes.json();
            if (Number.isFinite(repoData.stargazers_count)) {
              updated.stars = repoData.stargazers_count;
              repoUpdated = true;
            }
          } catch {
            // Keep cached repository stats when GitHub returns invalid JSON.
          }
        }

        let releasesUpdated = false;
        if (Array.isArray(allReleases)) {
          const published = allReleases.filter((rel) => rel && !rel.draft);
          if (published.length > 0) {
            updated.hasRelease = true;
            const latest = published.find((rel) => !rel.prerelease) || published[0];
            if (typeof latest.tag_name === "string" && latest.tag_name.trim()) {
              updated.version = latest.tag_name.trim();
            }
            const asset = pickDownloadAsset(latest.assets);
            updated.url = asset?.browser_download_url || null;

            let totalDownloads = 0;
            for (const rel of published) {
              if (!Array.isArray(rel.assets)) continue;
              for (const a of rel.assets) {
                if (Number.isFinite(a.download_count)) {
                  totalDownloads += a.download_count;
                }
              }
            }
            updated.downloads = totalDownloads;
          } else {
            updated.hasRelease = false;
            updated.version = "";
            updated.url = null;
            updated.downloads = 0;
          }
          releasesUpdated = true;
        }

        if (repoUpdated || releasesUpdated) {
          info = updated;
          STATS_CACHE.set(app.repo, info);
          if (repoUpdated && releasesUpdated) writeStatsStorage(app.repo, info);
        }
      } catch {
        // Keep the cached values visible when GitHub is unavailable.
      }
    })();
    STATS_REQUESTS.set(app.repo, request);
    await request;
    STATS_REQUESTS.delete(app.repo);

    if (activeIndex !== targetIndex) return;
    applyReleaseActions(info.hasRelease, info.version, info.url, app.repo);
    dom.statStars.textContent = info.stars === null ? "—" : formatCount(info.stars);
    dom.statDownloads.textContent = info.downloads === null ? "—" : formatCount(info.downloads);
  }

  function renderBannerTabs(app) {
    if (app.media.length <= 1) {
      dom.bannerTabs.hidden = true;
      dom.bannerTabs.innerHTML = "";
      return;
    }

    dom.bannerTabs.hidden = false;
    dom.bannerTabs.innerHTML = "";
    app.media.forEach((item, i) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "banner-tab";
      btn.setAttribute("role", "tab");
      btn.setAttribute("aria-selected", String(i === activeMediaIndex));
      btn.tabIndex = i === activeMediaIndex ? 0 : -1;
      btn.textContent = currentLang === "vi" ? item.labelVi : item.labelEn;
      btn.addEventListener("click", () => selectMedia(i));
      btn.addEventListener("pointerenter", () => preloadMedia(item));
      dom.bannerTabs.appendChild(btn);
    });
  }

  function getMediaSrc(item) {
    if (!item) return "";
    return (currentLang === "vi" ? item.srcVi : item.srcEn) || item.src || "";
  }

  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
  const preloadedMedia = new Set();
  let bannerLoadTimer = 0;

  function preloadMedia(item) {
    const src = getMediaSrc(item);
    if (!src || preloadedMedia.has(src)) return;
    preloadedMedia.add(src);
    new Image().src = src;
  }

  function finishBannerLoad(event) {
    window.clearTimeout(bannerLoadTimer);
    dom.bannerFrame.classList.remove("is-loading");
    dom.bannerFrame.setAttribute("aria-busy", "false");
    if (event.type !== "load") return;

    dom.bannerMedia.animate([{ opacity: 0 }, { opacity: 1 }], {
      duration: 200,
      easing: "cubic-bezier(0.23, 1, 0.32, 1)",
    });
    const app = APPS[activeIndex];
    if (app.isHome) return;
    playBannerVideo(app.media[activeMediaIndex]);
    preloadMedia(app.media[activeMediaIndex + 1]);
  }

  dom.bannerMedia.addEventListener("load", finishBannerLoad);
  dom.bannerMedia.addEventListener("error", finishBannerLoad);
  dom.bannerVideo.addEventListener("playing", () => dom.bannerVideo.classList.add("is-visible"));

  function stopBannerVideo() {
    dom.bannerVideo.classList.remove("is-visible");
    if (!dom.bannerVideo.hasAttribute("src")) return;
    dom.bannerVideo.pause();
    dom.bannerVideo.removeAttribute("src");
    dom.bannerVideo.load();
  }

  // Ảnh tĩnh hiện trước, video chỉ tải sau đó và chỉ cho cảnh đang xem.
  function playBannerVideo(item) {
    if (!item.video || dom.bannerVideo.getAttribute("src") === item.video) return;
    const reduced = reducedMotion.matches;
    dom.bannerVideo.controls = reduced;
    dom.bannerVideo.classList.toggle("is-visible", reduced);
    dom.bannerVideo.poster = reduced ? item.src : "";
    dom.bannerVideo.preload = reduced ? "none" : "auto";
    dom.bannerVideo.src = item.video;
    // Trình duyệt chặn tự phát thì giữ nguyên ảnh tĩnh.
    if (!reduced) dom.bannerVideo.play().catch(() => {});
  }

  function setBannerMedia(item, app) {
    const src = getMediaSrc(item);
    const label = `${app.name} — ${currentLang === "vi" ? item.labelVi : item.labelEn}`;
    dom.bannerMedia.alt = label;
    dom.bannerVideo.setAttribute("aria-label", label);
    if (dom.bannerMedia.getAttribute("src") === src) {
      if (dom.bannerMedia.complete) playBannerVideo(item);
      return;
    }

    stopBannerVideo();
    window.clearTimeout(bannerLoadTimer);
    dom.bannerFrame.classList.remove("is-loading");
    dom.bannerFrame.setAttribute("aria-busy", "true");
    dom.bannerMedia.src = src;
    bannerLoadTimer = window.setTimeout(() => dom.bannerFrame.classList.add("is-loading"), 120);
  }

  function scrollTabIntoView(tab) {
    const list = dom.bannerTabs;
    list.scrollTo({
      left: tab.offsetLeft - (list.clientWidth - tab.offsetWidth) / 2,
      behavior: reducedMotion.matches ? "auto" : "smooth",
    });
  }

  function selectMedia(mediaIdx) {
    const app = APPS[activeIndex];
    if (mediaIdx === activeMediaIndex || !app.media[mediaIdx]) return;
    activeMediaIndex = mediaIdx;
    setBannerMedia(app.media[mediaIdx], app);

    dom.bannerTabs.querySelectorAll(".banner-tab").forEach((tab, i) => {
      const selected = i === mediaIdx;
      tab.setAttribute("aria-selected", String(selected));
      tab.tabIndex = selected ? 0 : -1;
      if (selected) scrollTabIntoView(tab);
    });
  }

  dom.bannerTabs.addEventListener("keydown", (event) => {
    const step = { ArrowRight: 1, ArrowLeft: -1 }[event.key];
    if (!step || event.altKey || event.ctrlKey || event.metaKey) return;
    event.preventDefault();
    event.stopPropagation();
    const count = APPS[activeIndex].media.length;
    selectMedia((activeMediaIndex + step + count) % count);
    dom.bannerTabs.children[activeMediaIndex].focus({ preventScroll: true });
  });

  function moveDockPill(animate = true) {
    if (!dockPill) return;
    const activeBtn = dom.appDock.querySelector('.dock-item[aria-selected="true"]');
    if (!activeBtn) return;

    if (!animate) {
      dockPill.classList.add("no-anim");
    }
    dockPill.style.width = `${activeBtn.offsetWidth}px`;
    dockPill.style.transform = `translate3d(${activeBtn.offsetLeft}px, 0, 0)`;

    if (!animate) {
      void dockPill.offsetWidth;
      requestAnimationFrame(() => {
        if (dockPill) dockPill.classList.remove("no-anim");
      });
    }
  }

  function renderDock() {
    dom.appDock.innerHTML = "";
    dockPill = document.createElement("span");
    dockPill.className = "dock-pill no-anim";
    dockPill.setAttribute("aria-hidden", "true");
    dom.appDock.appendChild(dockPill);

    APPS.forEach((app, index) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "dock-item";
      btn.setAttribute("role", "tab");
      btn.setAttribute("aria-selected", String(index === activeIndex));
      btn.setAttribute("aria-controls", "stage-wrap");
      btn.setAttribute("tabindex", index === activeIndex ? "0" : "-1");
      btn.innerHTML = app.isHome
        ? `${HOME_SVG}<span class="dock-label">${app.dockLabel}</span>`
        : `<img class="dock-icon" src="${app.icon}" alt=""><span class="dock-label">${app.dockLabel}</span>`;
      btn.addEventListener("click", () => selectApp(index));
      if (!app.isHome) btn.addEventListener("pointerenter", () => preloadMedia(app.media[0]));
      dom.appDock.appendChild(btn);
    });
    dom.appDock.addEventListener(
      "wheel",
      (event) => {
        if (dom.appDock.scrollWidth <= dom.appDock.clientWidth) return;
        if (Math.abs(event.deltaY) > Math.abs(event.deltaX)) {
          event.preventDefault();
          dom.appDock.scrollLeft += event.deltaY;
        }
      },
      { passive: false }
    );
  }

  function replaySlide(el, direction) {
    el.classList.remove("slide-next", "slide-prev");
    if (!direction) return;
    void el.offsetWidth;
    el.classList.add(direction === "prev" ? "slide-prev" : "slide-next");
  }

  function createHomeSilk(canvas) {
    const noop = { start() {}, stop() {}, pause() {}, resize() {} };
    if (!canvas) return noop;
    const gl = canvas.getContext("webgl2", { antialias: true, alpha: false });
    if (!gl) return noop;

    const VS = `#version 300 es
precision highp float;
in vec2 aUv;
uniform float uPhase;
uniform float uSeed;
uniform float uYOffset;
uniform float uWidth;
uniform float uTilt;
uniform float uAspect;
out vec2 vUv;
out vec3 vNormal;
out vec3 vWorldPos;

vec3 evalSilk(vec2 uv) {
  float x = (uv.x - 0.5) * 9.6;
  float v = uv.y - 0.5;
  float t = uPhase + uSeed;

  float spineY =
    0.34 * sin(x * 0.92 - t) +
    0.16 * sin(x * 1.65 + t * 2.0 + uSeed * 0.7) +
    0.07 * cos(x * 2.4 - t);

  float twist =
    0.64 * sin(x * 0.85 - t + uSeed * 1.3) +
    0.32 * cos(x * 1.45 + t);

  float localY = v * uWidth * cos(twist) + 0.11 * sin(v * 5.0 + x * 1.5 - t);
  float localZ = v * uWidth * sin(twist) + 0.28 * cos(x * 1.15 - t + v * 2.4);

  float y = uYOffset + spineY + x * uTilt + localY;
  float z = -0.35 + localZ + 0.18 * sin(x * 0.8 + t);
  return vec3(x, y, z);
}

void main() {
  vUv = aUv;
  vec3 p = evalSilk(aUv);
  float eps = 0.004;
  vec3 px = evalSilk(aUv + vec2(eps, 0.0));
  vec3 py = evalSilk(aUv + vec2(0.0, eps));
  vNormal = normalize(cross(px - p, py - p));
  vWorldPos = p;

  vec3 camPos = vec3(0.0, 0.0, 2.55);
  vec3 rel = p - camPos;
  float coverScale = max(1.0, uAspect / (16.0 / 9.0));
  float f = 1.85 * coverScale;
  float z = max(0.25, -rel.z);
  gl_Position = vec4((rel.x * f) / (z * uAspect), (rel.y * f) / z, (z - 0.25) / 6.0 - 0.5, 1.0);
}`;

    const FS = `#version 300 es
precision highp float;
in vec2 vUv;
in vec3 vNormal;
in vec3 vWorldPos;
uniform float uOpacity;
uniform float uShade;
out vec4 fragColor;

void main() {
  vec3 N = normalize(gl_FrontFacing ? vNormal : -vNormal);
  vec3 V = normalize(vec3(0.0, 0.0, 2.55) - vWorldPos);

  vec3 L1 = normalize(vec3(-0.35, 0.85, 0.65));
  vec3 L2 = normalize(vec3(0.75, -0.55, 0.45));
  vec3 H1 = normalize(L1 + V);
  vec3 H2 = normalize(L2 + V);

  float ndv = clamp(dot(N, V), 0.0, 1.0);
  float fresnel = pow(1.0 - ndv, 2.35);

  float diff1 = max(dot(N, L1), 0.0);
  float diff2 = max(dot(N, L2), 0.0);
  float spec1 = pow(max(dot(N, H1), 0.0), 42.0);
  float spec2 = pow(max(dot(N, H2), 0.0), 18.0);

  float edge = smoothstep(0.0, 0.14, vUv.y) * smoothstep(1.0, 0.86, vUv.y);
  float rimEdge = pow(max(0.0, 1.0 - min(vUv.y, 1.0 - vUv.y) * 9.0), 2.0);

  float lum =
    0.025 * uShade +
    (diff1 * 0.42 + diff2 * 0.14) * uShade +
    fresnel * 0.88 +
    spec1 * 0.92 +
    spec2 * 0.28 +
    rimEdge * 0.52;

  vec3 col = vec3(lum * 0.97, lum * 0.99, lum * 1.04);
  col = pow(clamp(col, 0.0, 1.0), vec3(0.92));

  float alpha = uOpacity * edge;
  fragColor = vec4(col, alpha);
}`;

    function compile(type, src) {
      const s = gl.createShader(type);
      gl.shaderSource(s, src);
      gl.compileShader(s);
      if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) {
        gl.deleteShader(s);
        return null;
      }
      return s;
    }

    const vs = compile(gl.VERTEX_SHADER, VS);
    const fs = compile(gl.FRAGMENT_SHADER, FS);
    if (!vs || !fs) return noop;

    const prog = gl.createProgram();
    gl.attachShader(prog, vs);
    gl.attachShader(prog, fs);
    gl.linkProgram(prog);
    if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) return noop;
    gl.useProgram(prog);

    const NX = 160;
    const NY = 40;
    const verts = [];
    const indices = [];
    for (let j = 0; j <= NY; j += 1) {
      for (let i = 0; i <= NX; i += 1) {
        verts.push(i / NX, j / NY);
      }
    }
    for (let j = 0; j < NY; j += 1) {
      for (let i = 0; i < NX; i += 1) {
        const a = j * (NX + 1) + i;
        const b = a + 1;
        const c = a + (NX + 1);
        const d = c + 1;
        indices.push(a, b, c, b, d, c);
      }
    }

    const vao = gl.createVertexArray();
    gl.bindVertexArray(vao);
    const vbo = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, vbo);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(verts), gl.STATIC_DRAW);
    const loc = gl.getAttribLocation(prog, "aUv");
    gl.enableVertexAttribArray(loc);
    gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);

    const ebo = gl.createBuffer();
    gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, ebo);
    gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, new Uint32Array(indices), gl.STATIC_DRAW);

    const uPhase = gl.getUniformLocation(prog, "uPhase");
    const uSeed = gl.getUniformLocation(prog, "uSeed");
    const uYOffset = gl.getUniformLocation(prog, "uYOffset");
    const uWidth = gl.getUniformLocation(prog, "uWidth");
    const uTilt = gl.getUniformLocation(prog, "uTilt");
    const uAspect = gl.getUniformLocation(prog, "uAspect");
    const uOpacity = gl.getUniformLocation(prog, "uOpacity");
    const uShade = gl.getUniformLocation(prog, "uShade");

    gl.enable(gl.BLEND);
    gl.blendFunc(gl.SRC_ALPHA, gl.ONE_MINUS_SRC_ALPHA);
    gl.disable(gl.DEPTH_TEST);

    const layers = [
      { seed: 0.2, y: 0.18, width: 0.92, tilt: -0.09, op: 0.62, shade: 0.72 },
      { seed: 1.85, y: -0.06, width: 0.78, tilt: 0.07, op: 0.78, shade: 0.92 },
      { seed: 3.4, y: -0.28, width: 0.86, tilt: -0.05, op: 0.84, shade: 1.05 },
      { seed: 4.9, y: 0.02, width: 0.56, tilt: 0.11, op: 0.58, shade: 0.86 },
    ];

    let rafId = 0;
    let startTime = 0;
    const TWO_PI = Math.PI * 2;
    const PERIOD_MS = 6000;

    function resize() {
      const w = canvas.clientWidth;
      const h = canvas.clientHeight;
      if (!w || !h) return;
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      const pw = Math.round(w * dpr);
      const ph = Math.round(h * dpr);
      if (canvas.width !== pw || canvas.height !== ph) {
        canvas.width = pw;
        canvas.height = ph;
      }
      gl.viewport(0, 0, canvas.width, canvas.height);
      gl.uniform1f(uAspect, w / h);
    }

    function draw(phase) {
      gl.clearColor(0.018, 0.022, 0.035, 1.0);
      gl.clear(gl.COLOR_BUFFER_BIT);
      gl.uniform1f(uPhase, phase);
      for (const l of layers) {
        gl.uniform1f(uSeed, l.seed);
        gl.uniform1f(uYOffset, l.y);
        gl.uniform1f(uWidth, l.width);
        gl.uniform1f(uTilt, l.tilt);
        gl.uniform1f(uOpacity, l.op);
        gl.uniform1f(uShade, l.shade);
        gl.drawElements(gl.TRIANGLES, indices.length, gl.UNSIGNED_INT, 0);
      }
    }

    function tick(now) {
      if (!startTime) startTime = now;
      const elapsed = now - startTime;
      const phase = ((elapsed % PERIOD_MS) / PERIOD_MS) * TWO_PI;
      draw(phase);
      rafId = requestAnimationFrame(tick);
    }

    function start() {
      canvas.hidden = false;
      resize();
      const reduced =
        window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      if (reduced) {
        if (rafId) {
          cancelAnimationFrame(rafId);
          rafId = 0;
        }
        draw(0.25 * TWO_PI);
        return;
      }
      if (!rafId) {
        rafId = requestAnimationFrame(tick);
      }
    }

    function pause() {
      if (rafId) {
        cancelAnimationFrame(rafId);
        rafId = 0;
      }
    }

    function stop() {
      pause();
      canvas.hidden = true;
    }

    return { start, stop, pause, resize };
  }

  const homeSilk = createHomeSilk(dom.homeSilk);

  function renderApp(direction, scrollDock) {
    const app = APPS[activeIndex];
    const ui = UI_TEXT[currentLang];

    applyPalette(app);
    dom.footerCopy.textContent = ui.copyright;

    const dockButtons = dom.appDock.querySelectorAll(".dock-item");
    dockButtons.forEach((btn, i) => {
      const selected = i === activeIndex;
      btn.setAttribute("aria-selected", String(selected));
      btn.setAttribute("tabindex", selected ? "0" : "-1");
      if (selected && scrollDock) {
        btn.scrollIntoView({ inline: "center", block: "nearest", behavior: "smooth" });
      }
    });
    moveDockPill(Boolean(direction));

    if (app.isHome) {
      const h = HOME_TEXT[currentLang];
      dom.homeEyebrow.textContent = h.eyebrow;
      dom.homeLine1.textContent = h.line1;
      dom.homeLine2.textContent = h.line2;
      dom.homeSub1.textContent = h.sub1;
      dom.homeSub2.textContent = h.sub2;
      dom.homeHero.hidden = false;
      dom.heroSplit.hidden = true;
      stopBannerVideo();
      homeSilk.start();
      replaySlide(dom.homeHero, direction);
      return;
    }

    homeSilk.stop();
    dom.homeHero.hidden = true;
    dom.heroSplit.hidden = false;

    const t = app[currentLang];
    const firstMedia = app.media[activeMediaIndex] || app.media[0];

    dom.appIconImg.src = app.icon;
    dom.appIconImg.alt = app.name;
    dom.appName.textContent = app.name;
    dom.headlineLine1.textContent = t.line1;
    dom.headlineLine2.textContent = t.line2;
    dom.heroIntro.textContent = t.intro;

    applyReleaseActions(
      Boolean(app.hasRelease),
      app.version,
      null,
      app.repo
    );
    dom.btnGithub.href = `https://github.com/${OWNER}/${app.repo}`;

    dom.statStarsLabel.textContent = ui.starsLabel;
    dom.statDownloadsLabel.textContent = ui.downloadsLabel;
    dom.statStars.textContent = "—";
    dom.statDownloads.textContent = "—";

    setBannerMedia(firstMedia, app);
    renderBannerTabs(app);

    replaySlide(dom.heroCopy, direction);
    hydrateGitHubStats(app, activeIndex);
  }

  function selectApp(index, updateHash = true) {
    const nextIndex = (index + APPS.length) % APPS.length;
    if (nextIndex === activeIndex && updateHash) return;
    const direction = nextIndex >= activeIndex ? "next" : "prev";
    activeIndex = nextIndex;
    activeMediaIndex = 0;
    renderApp(direction, true);
    const app = APPS[activeIndex];
    if (updateHash && window.location.hash !== `#${app.id}`) {
      history.replaceState(null, "", `#${app.id}`);
    }
  }

  function initFromHash() {
    const hash = window.location.hash.replace(/^#/, "").trim();
    const found = APPS.findIndex((app) => app.id === hash);
    return found >= 0 ? found : 0;
  }

  dom.homeLink.addEventListener("click", (e) => {
    e.preventDefault();
    selectApp(0);
  });

  dom.langVi.addEventListener("click", () => applyLang("vi"));
  dom.langEn.addEventListener("click", () => applyLang("en"));
  dom.themeToggle.addEventListener("click", () => {
    applyTheme(currentTheme === "dark" ? "light" : "dark");
  });

  document.addEventListener("keydown", (event) => {
    if (event.altKey || event.ctrlKey || event.metaKey) return;
    const tag = event.target && event.target.tagName;
    if (tag === "INPUT" || tag === "TEXTAREA" || tag === "SELECT") return;
    if (event.key === "ArrowRight") {
      event.preventDefault();
      selectApp(activeIndex + 1);
    } else if (event.key === "ArrowLeft") {
      event.preventDefault();
      selectApp(activeIndex - 1);
    } else if (event.key === "0" || event.key === "Home") {
      selectApp(0);
    } else {
      const num = Number(event.key);
      if (Number.isInteger(num) && num >= 1 && num < APPS.length) {
        selectApp(num);
      }
    }
  });

  activeIndex = initFromHash();
  renderDock();
  applyTheme(currentTheme);
  applyLang(currentLang);
  moveDockPill(false);
  document.addEventListener("visibilitychange", () => {
    if (document.hidden) homeSilk.pause();
    else if (APPS[activeIndex].isHome) homeSilk.start();
  });
  window.addEventListener("resize", () => {
    moveDockPill(false);
    homeSilk.resize();
  });
  if (document.fonts && document.fonts.ready) {
    document.fonts.ready.then(() => moveDockPill(false));
  }
})();
