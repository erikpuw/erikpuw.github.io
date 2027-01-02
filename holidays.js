// Lời chúc dịp lễ dưới câu giới thiệu ở Home, tự chạy hằng năm theo giờ máy khách:
// Giáng sinh 20/12 đến hết 30/12 có dây đèn, Tết Dương 31/12 đến hết 1/1 có pháo hoa,
// Tết Âm mùng 1 đến hết mùng 7 có pháo hoa, hoa rơi, con giáp và tên năm.
// Kiểu nổ, bộ màu và loại hoa chọn theo năm nên năm sau khác năm trước.
(() => {
  // Trình duyệt chỉ hẹn giờ được tối đa gần 25 ngày, xa hơn thì hẹn nhiều chặng.
  const MAX_DELAY = 2 ** 31 - 1;
  // Mùng 1 theo lịch Việt Nam, tính là ngày thứ mấy của tháng 1 (37 là 6/2). Bắt đầu từ 2027, hết năm 2100.
  // Không dùng lịch âm của trình duyệt vì có bản tính lệch một ngày.
  const TET_FROM = 2027;
  const TET_DAYS = [
    37, 26, 44, 33, 23, 42, 31, 50, 39, 28, 46, 35, 24, 43, 32, 22, 41, 30, 48, 37, 26, 45, 33, 23, 42,
    32, 49, 39, 28, 46, 35, 24, 43, 33, 21, 40, 29, 48, 36, 26, 45, 34, 23, 42, 31, 50, 38, 27, 46, 36,
    24, 43, 33, 22, 40, 29, 48, 37, 26, 45, 34, 24, 41, 30, 49, 38, 27, 46, 36, 25, 43, 32, 21, 40,
  ];

  const GREETINGS = {
    christmas: {
      vi: () => "Giáng sinh an lành",
      en: () => "Merry Christmas",
      "zh-CN": () => "圣诞快乐",
      ja: () => "メリークリスマス",
      ko: () => "메리 크리스마스",
      th: () => "สุขสันต์วันคริสต์มาส",
      es: () => "Feliz Navidad",
      pt: () => "Feliz Natal",
      de: () => "Frohe Weihnachten",
      ru: () => "С Рождеством",
      fr: () => "Joyeux Noël",
    },
    newYear: {
      vi: () => "Chúc mừng năm mới",
      en: () => "Happy New Year",
      "zh-CN": () => "新年快乐",
      ja: () => "あけましておめでとう",
      ko: () => "새해 복 많이 받으세요",
      th: () => "สวัสดีปีใหม่",
      es: () => "Feliz Año Nuevo",
      pt: () => "Feliz Ano Novo",
      de: () => "Frohes neues Jahr",
      ru: () => "С Новым годом",
      fr: () => "Bonne année",
    },
    tet: {
      vi: (year) => `Mừng Xuân ${lunarName(year, STEMS_VI, BRANCHES_VI, " ")}`,
      en: () => "Happy Lunar New Year",
      "zh-CN": (year) => `${lunarName(year, STEMS_ZH, BRANCHES_ZH, "")}年 新春快乐`,
      ja: () => "旧正月おめでとう",
      ko: () => "행복한 설날 보내세요",
      th: () => "สุขสันต์วันตรุษจีน",
      es: () => "Feliz Año Nuevo Lunar",
      pt: () => "Feliz Ano Novo Lunar",
      de: () => "Frohes Mondneujahr",
      ru: () => "С Лунным Новым годом",
      fr: () => "Bonne année lunaire",
    },
  };
  // Tệp phông chỉ chứa đúng các chữ của lời chúc và chữ số, sửa lời chúc thì phải lấy lại phông.
  // wish và title là hệ số cỡ chữ, vì các phông viết tay to nhỏ khác nhau.
  const FONTS = {
    vi: { file: "great-vibes", wish: 1.75, title: 1.3 },
    en: { file: "great-vibes", wish: 1.75, title: 1.3 },
    "zh-CN": { file: "ma-shan-zheng", wish: 1.3, title: 1.1 },
    ja: { file: "yuji-syuku", wish: 1.1, title: 1 },
    ko: { file: "nanum-pen-script", wish: 1.7, title: 1.35 },
    th: { file: "charm", wish: 1.35, title: 1.1 },
    es: { file: "great-vibes", wish: 1.55, title: 1.3 },
    pt: { file: "great-vibes", wish: 1.55, title: 1.3 },
    de: { file: "great-vibes", wish: 1.55, title: 1.3 },
    ru: { file: "great-vibes", wish: 1.45, title: 1.25 },
    fr: { file: "great-vibes", wish: 1.55, title: 1.3 },
  };
  // Can và chi xếp theo số dư của năm khi chia 10 và 12.
  const STEMS_VI = ["Canh", "Tân", "Nhâm", "Quý", "Giáp", "Ất", "Bính", "Đinh", "Mậu", "Kỷ"];
  const BRANCHES_VI = ["Thân", "Dậu", "Tuất", "Hợi", "Tý", "Sửu", "Dần", "Mão", "Thìn", "Tỵ", "Ngọ", "Mùi"];
  const STEMS_ZH = [..."庚辛壬癸甲乙丙丁戊己"];
  const BRANCHES_ZH = [..."申酉戌亥子丑寅卯辰巳午未"];
  const ANIMALS = [..."🐒🐓🐕🐖🐀🐂🐅🐇🐉🐍🐎🐐"];
  // Con giáp khác nhau tùy nước: Việt Nam có trâu và mèo, Nhật có lợn rừng, Nhật và Hàn có cừu.
  const LOCAL_ANIMALS = { vi: { 5: "🐃", 7: "🐈" }, ja: { 3: "🐗", 11: "🐑" }, ko: { 11: "🐑" } };

  const lunarName = (year, stems, branches, gap) => stems[year % 10] + gap + branches[year % 12];

  function seasonsOf(year) {
    const season = (kind, month, day, days) => ({
      kind,
      year,
      start: new Date(year, month, day),
      end: new Date(year, month, day + days),
    });
    const tet = TET_DAYS[year - TET_FROM];
    return [
      // Ngày 0 của tháng 1 là 31/12 năm trước, hôm đó đã chúc năm sắp tới.
      season("newYear", 0, 0, 2),
      ...(tet ? [season("tet", 0, tet, 7)] : []),
      season("christmas", 11, 20, 11),
    ];
  }

  // Trang mở sẵn thì tự hiện đúng lúc sang ngày lễ.
  function schedule() {
    const now = new Date();
    const year = now.getFullYear();
    const season = [...seasonsOf(year), ...seasonsOf(year + 1)].find(({ end }) => end > now);
    const wait = season.start - now;
    if (wait <= 0) show(season);
    else setTimeout(schedule, Math.min(wait, MAX_DELAY));
  }

  function show({ kind, year, end }) {
    const lunar = kind === "tet";
    const christmas = kind === "christmas";
    const TAU = Math.PI * 2;
    const between = (min, max) => min + Math.random() * (max - min);

    // Mỗi hàm trả về hướng bay của hạt thứ i trong n hạt, độ dài tối đa khoảng 1.
    const polar = (angle, length) => [Math.cos(angle) * length, Math.sin(angle) * length];
    const SHAPES = [
      function heart(i, n) {
        const a = (i / n) * TAU;
        const y = 13 * Math.cos(a) - 5 * Math.cos(2 * a) - 2 * Math.cos(3 * a) - Math.cos(4 * a);
        return [Math.sin(a) ** 3, -y / 16];
      },
      function rings(i, n) {
        return polar((i / n) * TAU * 2, i % 2 ? 1 : 0.5);
      },
      function round() {
        return polar(between(0, TAU), Math.sqrt(between(0.08, 1)));
      },
      function willow(i, n) {
        return polar((i / n) * TAU, between(0.55, 0.9));
      },
      function star(i, n) {
        const along = (i / n) * 10;
        const corner = Math.floor(along);
        const point = (k) => polar((k / 10) * TAU - TAU / 4, k % 2 ? 0.42 : 1);
        const [ax, ay] = point(corner);
        const [bx, by] = point(corner + 1);
        return [ax + (bx - ax) * (along - corner), ay + (by - ay) * (along - corner)];
      },
    ];
    // Sắc độ màu, độ sáng tùy nền tối hay sáng.
    const LUNAR_PALETTES = [
      [45, 0],
      [45, 0, 330],
      [45, 15],
    ];
    const CHRISTMAS_PALETTES = [
      [45, 0, 140],
      [45],
      [0, 45, 200, 140],
    ];
    const PALETTES = [
      [0, 45],
      [200, 170, 45],
      [285, 330, 45],
      [45, 8, 200, 320],
    ];
    const shape = SHAPES[year % SHAPES.length];
    const palettes = { christmas: CHRISTMAS_PALETTES, newYear: PALETTES, tet: LUNAR_PALETTES }[kind];
    const hues = palettes[year % palettes.length];
    const droop = shape.name === "willow" ? 0.55 : 0.16;

    const RISE = 0.7;
    const LIFE = 2;
    const SPARKS = 72;
    const root = document.documentElement;
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

    const uniqueFiles = [...new Set(Object.values(FONTS).map((f) => f.file))];
    const style = document.createElement("style");
    style.textContent = `
      ${uniqueFiles.map((file) => `
      @font-face { font-family: "Holiday ${file}"; src: url("assets/fonts/${file}.woff2") format("woff2"); font-display: block; }`).join("")}
      ${Object.entries(FONTS).map(([lang, { file, wish, title }]) => `
      .holiday:lang(${lang}) { font-family: "Holiday ${file}", var(--font-sans); --wish: ${wish}; --title: ${title}; }`).join("")}
      .holiday { position: relative; display: flex; flex-direction: column; align-items: center; justify-content: center; width: min(720px, 100vw); height: clamp(124px, 100dvh - 565px, 185px); --wish: 1; --title: 1; --fit: 1; --gold-a: #fff3cf; --gold-b: #e3b661; }
      [data-theme="light"] .holiday { --gold-a: #b98422; --gold-b: #7d5410; }
      .holiday canvas { position: absolute; inset: 0; width: 100%; height: 100%; pointer-events: none; }
      .holiday p { position: relative; margin: 0; }
      .holiday-wish { display: flex; align-items: center; gap: 14px; font-size: calc(min(1.12rem, 4.3vw) * var(--wish) * var(--fit)); line-height: 1.15; white-space: nowrap; color: var(--text); }
      .holiday-wish::before, .holiday-wish::after { content: ""; width: 34px; height: 1px; background: linear-gradient(90deg, transparent, var(--gold-b)); }
      .holiday-wish::after { transform: scaleX(-1); }
      .holiday-title { display: flex; align-items: center; gap: 0.22em; font-size: calc(clamp(2rem, 3.4vw, 3.2rem) * var(--title) * var(--fit)); line-height: 1.1; white-space: nowrap; text-shadow: none; }
      .holiday-title.is-wish { font-size: calc(clamp(1.65rem, 2.7vw, 2.5rem) * var(--title) * var(--fit)); line-height: 1.3; }
      /* Nới khung để nét lượn của chữ viết tay không bị cắt */
      .holiday-title span { margin: -0.15em -0.25em; padding: 0.15em 0.25em; color: transparent; background: linear-gradient(180deg, var(--gold-a), var(--gold-b)); background-clip: text; -webkit-background-clip: text; }
      /* Chỉ lấy bóng của hình con giáp, tô một màu vàng */
      .holiday-title i { font-size: 0.62em; font-style: normal; color: transparent; text-shadow: 0 0 0 var(--gold-b); }
      @media (max-width: 480px) { .holiday { width: 100vw; height: clamp(132px, 21dvh, 170px); --fit: 0.9; } .home-center:has(.holiday) { gap: 10px; } .holiday-wish::before, .holiday-wish::after { display: none; } }
      @media (max-height: 740px) and (max-width: 480px) { .holiday { height: clamp(118px, 19dvh, 150px); --fit: 0.85; } }
      @media (max-height: 720px) { .home-center { gap: 10px; } }
      @media (max-height: 720px) and (min-width: 481px) { .holiday { --fit: 0.74; } }
    `;
    document.head.append(style);

    // Khách đưa tay tới nút ngôn ngữ thì tải sẵn phông các tiếng, bấm đổi là có ngay chữ viết tay.
    const langBtn = document.getElementById("lang-btn");
    const loadFonts = () => {
      for (const file of uniqueFiles) document.fonts.load(`1em "Holiday ${file}"`).catch(() => {});
    };
    for (const type of ["pointerenter", "focus"]) langBtn.addEventListener(type, loadFonts, { once: true });

    const box = document.createElement("div");
    box.className = "holiday";
    const canvas = document.createElement("canvas");
    canvas.setAttribute("aria-hidden", "true");
    const wish = document.createElement("p");
    wish.className = "holiday-wish";
    const title = document.createElement("p");
    title.className = "holiday-title";
    title.classList.toggle("is-wish", christmas);
    const titleText = document.createElement("span");
    title.append(titleText);
    const animal = document.createElement("i");
    animal.setAttribute("aria-hidden", "true");
    if (lunar) title.prepend(animal);
    box.append(canvas, ...(christmas ? [] : [wish]), title);
    document.querySelector(".home-center").append(box);

    // Giáng sinh thì lời chúc là dòng lớn, năm mới thì số năm là dòng lớn.
    const setText = () => {
      const { lang } = root;
      const branch = year % 12;
      const greeting = (GREETINGS[kind][lang] || GREETINGS[kind].en)(year);
      wish.textContent = greeting;
      titleText.textContent = christmas ? greeting : year;
      animal.textContent = LOCAL_ANIMALS[lang]?.[branch] || ANIMALS[branch];
    };
    setText();
    const rootObserver = new MutationObserver(() => {
      setText();
      // Khung đứng yên phải vẽ lại để đổi màu theo nền.
      if (reducedMotion.matches) restart();
    });
    rootObserver.observe(root, { attributeFilter: ["lang", "data-theme"] });

    const ctx = canvas.getContext("2d");
    let width = 0;
    let height = 0;
    let bursts = [];
    let nextLaunch = 0;
    let side = 0;
    let frame = 0;

    // Nổ hai bên để không che chữ, giữ trong vùng an toàn để không bị cắt sát mép.
    function launch(start) {
      side = (side + 1) % 4;
      const hue = hues[Math.floor(Math.random() * hues.length)];
      const narrow = width < 520;
      const radius = narrow
        ? Math.min(height * 0.34, width * 0.14) * between(0.82, 1.0)
        : Math.min(height, width * 0.36) * between(0.32, 0.4);
      const rawX = width * ((narrow ? [0.14, 0.86, 0.18, 0.82] : [0.14, 0.86, 0.27, 0.73])[side] + between(-0.04, 0.04));
      const minX = radius + 10;
      const maxX = Math.max(minX, width - radius - 10);
      const rawY = height * between(0.38, 0.5);
      const minY = radius + 8;
      const maxY = Math.max(minY, height - radius * (1 + droop * 1.4) - 8);
      return {
        start,
        x: Math.min(maxX, Math.max(minX, rawX)),
        y: Math.min(maxY, Math.max(minY, rawY)),
        radius,
        hue,
        sparks: Array.from({ length: SPARKS }, (_, i) => shape(i, SPARKS)),
      };
    }

    function drawBurst({ start, x, y, radius, hue, sparks }, time) {
      const light = root.dataset.theme === "light";
      ctx.strokeStyle = `hsl(${hue} 90% ${light ? 45 : 66}%)`;
      const age = time - start;
      if (age < RISE) {
        const at = (t) => y + (height * 0.8 - y) * (1 - t / RISE) ** 2;
        ctx.globalAlpha = 0.8;
        ctx.beginPath();
        ctx.moveTo(x, at(Math.max(0, age - 0.08)));
        ctx.lineTo(x, at(age));
        ctx.stroke();
        return;
      }
      const t = age - RISE;
      ctx.globalAlpha = Math.max(0, 1 - (t / LIFE) ** 2);
      ctx.beginPath();
      for (const [dx, dy] of sparks) {
        for (const [i, moment] of [Math.max(0, t - 0.16), t].entries()) {
          const spread = radius * (1 - Math.exp(-3.2 * moment));
          const px = x + dx * spread;
          const py = y + dy * spread + radius * droop * moment * moment;
          if (i) ctx.lineTo(px + 0.01, py);
          else ctx.moveTo(px, py);
        }
      }
      // Quầng mờ bên ngoài, lõi sáng bên trong.
      const alpha = ctx.globalAlpha;
      ctx.globalAlpha = alpha * 0.25;
      ctx.lineWidth = 5;
      ctx.stroke();
      ctx.globalAlpha = alpha;
      ctx.lineWidth = 2;
      ctx.stroke();
    }

    // Hoa mai năm chẵn, hoa đào năm lẻ.
    const petals = Array.from({ length: lunar ? 16 : 0 }, (_, i) => ({
      x: (i + Math.random()) / 16,
      size: between(3.2, 5),
      speed: between(14, 24),
      offset: Math.random() * 1000,
      spin: between(-0.8, 0.8),
    }));

    function drawPetals(time) {
      const light = root.dataset.theme === "light";
      const hue = year % 2 ? 340 : 48;
      for (const { x, size, speed, offset, spin } of petals) {
        const range = height + size * 4;
        const fallen = (offset + time * speed) % range;
        const margin = size * 2.2 + 12;
        const span = Math.max(0, width - margin * 2);
        const cx = margin + x * span + Math.sin(time * 0.8 + offset) * 10;
        const cy = fallen - size * 2;
        ctx.globalAlpha = Math.min(1, fallen / 24, (range - fallen) / 24);
        ctx.fillStyle = `hsl(${hue} 90% ${light ? 58 : 74}%)`;
        ctx.beginPath();
        for (let i = 0; i < 5; i += 1) {
          const [px, py] = polar((i / 5) * TAU + time * spin + offset, size * 0.8);
          ctx.moveTo(cx + px + size * 0.62, cy + py);
          ctx.arc(cx + px, cy + py, size * 0.62, 0, TAU);
        }
        ctx.fill();
        ctx.fillStyle = year % 2 ? "#ffe08a" : "#d9480f";
        ctx.beginPath();
        ctx.arc(cx, cy, size * 0.4, 0, TAU);
        ctx.fill();
      }
    }

    // Dây đèn vắt ba nhịp phía trên lời chúc, bóng sáng dần rồi dịu lần lượt.
    function drawLights(time) {
      const light = root.dataset.theme === "light";
      const spans = 3;
      const bulbs = 24;
      const wireY = (u) => 5 + height * 0.2 * Math.sin(((u * spans) % 1) * Math.PI);
      ctx.globalAlpha = 0.5;
      ctx.lineWidth = 1;
      ctx.strokeStyle = light ? "#8a94a3" : "#6b7687";
      ctx.beginPath();
      for (let i = 0; i <= 120; i += 1) ctx.lineTo((i / 120) * width, wireY(i / 120));
      ctx.stroke();
      for (let i = 0; i < bulbs; i += 1) {
        const u = (i + 0.5) / bulbs;
        const glow = 0.55 + 0.45 * Math.sin(time * 1.6 + i * 2.1);
        ctx.fillStyle = `hsl(${hues[i % hues.length]} 85% ${light ? 48 : 66}%)`;
        for (const [radius, alpha] of [[8, glow * 0.18], [2.8, 0.4 + glow * 0.6]]) {
          ctx.globalAlpha = alpha;
          ctx.beginPath();
          ctx.arc(u * width, wireY(u) + 4, radius, 0, TAU);
          ctx.fill();
        }
      }
    }

    function draw(time) {
      ctx.clearRect(0, 0, width, height);
      if (christmas) drawLights(time);
      drawPetals(time);
      for (const burst of bursts) drawBurst(burst, time);
    }

    function tick(ms) {
      const time = ms / 1000;
      if (!christmas && time >= nextLaunch) {
        bursts.push(launch(time));
        nextLaunch = time + between(0.4, 0.8);
      }
      bursts = bursts.filter((burst) => time - burst.start < RISE + LIFE);
      draw(time);
      frame = requestAnimationFrame(tick);
    }

    // Chỉ chạy khi Home đang hiện; máy chọn giảm chuyển động thì vẽ một khung đứng yên.
    function restart() {
      cancelAnimationFrame(frame);
      width = canvas.clientWidth;
      height = canvas.clientHeight;
      if (!width) return;
      const scale = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(width * scale);
      canvas.height = Math.round(height * scale);
      ctx.scale(scale, scale);
      ctx.lineWidth = 2;
      ctx.lineCap = "round";
      bursts = [];
      nextLaunch = 0;
      if (reducedMotion.matches) {
        if (!christmas) bursts = [launch(0), launch(0), launch(0), launch(0)];
        draw(RISE + 0.7);
      } else {
        frame = requestAnimationFrame(tick);
      }
    }

    const resizeObserver = new ResizeObserver(restart);
    resizeObserver.observe(canvas);
    reducedMotion.addEventListener("change", restart);

    setTimeout(() => {
      cancelAnimationFrame(frame);
      resizeObserver.disconnect();
      rootObserver.disconnect();
      reducedMotion.removeEventListener("change", restart);
      box.remove();
      style.remove();
      schedule();
    }, end - Date.now());
  }

  schedule();
})();
