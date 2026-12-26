// Tuyết rơi mùa lễ, mỗi năm tự chạy từ 20/12 đến hết 1/1 theo giờ máy khách.
// Tuyết rơi là hai tấm ảnh lặp do CSS trượt, tuyết đọng chỉ vẽ lại lúc dày thêm hoặc bị gạt.
(() => {
  const today = new Date();
  const year = today.getFullYear();
  const newYearsDay = today.getMonth() === 0 && today.getDate() === 1;
  if (!newYearsDay && today < new Date(year, 11, 20)) return;
  // 0 giờ ngày 2/1, để trang đang mở cũng tự tắt.
  const END = new Date(newYearsDay ? year : year + 1, 0, 2).getTime();

  const PILE_SECONDS = 18;
  const GROW_MS = 600;
  const COLUMN = 3;
  // Chừa chỗ phía trên nút cho lớp tuyết dày nhất.
  const HEADROOM = 12;
  // Tuyết rơi chậm nên 30 khung mỗi giây là đủ, trình duyệt bớt nửa số lần ghép hình.
  const FALL_FPS = 30;
  const FALL_PARTS = 12;
  const SWAY = 14;
  const SVG = "http://www.w3.org/2000/svg";
  const root = document.documentElement;
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

  // Bông ở xa nhỏ, mờ và rơi chậm hơn.
  const LAYERS = [
    { name: "far", tile: 440, count: 11, radius: [0.8, 1.6], alpha: [0.3, 0.5], seconds: 16 },
    { name: "near", tile: 620, count: 17, radius: [1.6, 2.8], alpha: [0.5, 0.8], seconds: 12 },
  ];

  const between = (min, max) => min + Math.random() * (max - min);

  function flakeImages({ tile, count, radius, alpha }) {
    const circles = Array.from({ length: count }, () => {
      const r = between(...radius);
      return `<circle cx="${between(r, tile - r).toFixed(1)}" cy="${between(r, tile - r).toFixed(1)}" r="${r.toFixed(1)}" opacity="${between(...alpha).toFixed(2)}"/>`;
    }).join("");
    return ["#fff", "#7c97bd"].map((color) => {
      const svg = `<svg xmlns="${SVG}" width="${tile}" height="${tile}" fill="${color}">${circles}</svg>`;
      return `url("data:image/svg+xml,${encodeURIComponent(svg)}")`;
    });
  }

  // Rơi đúng một ô ảnh rồi lặp, vừa rơi vừa lắc ngang theo hình sin.
  function fallFrames(tile) {
    return Array.from({ length: FALL_PARTS + 1 }, (_, i) => {
      const sway = (Math.sin((i / FALL_PARTS) * Math.PI * 2) * SWAY).toFixed(1);
      return `${((i / FALL_PARTS) * 100).toFixed(3)}% { transform: translate(${sway}px, ${((i / FALL_PARTS) * tile).toFixed(1)}px); }`;
    }).join(" ");
  }

  const style = document.createElement("style");
  style.textContent =
    `
    .snow-fall { position: fixed; inset: 0; z-index: 0; overflow: clip; pointer-events: none; }
    .snow-fall div { position: absolute; }
    .hero-actions, .banner-stage, .dock-wrap { position: relative; }
    .snow-pile { position: absolute; overflow: visible; pointer-events: none; fill: #eef4fc; }
    [data-theme="light"] .snow-pile { fill: #b4c8e3; }
    .snow-specks { position: fixed; left: 0; width: 100%; height: 220px; z-index: 0; pointer-events: none; }
    @media (prefers-reduced-motion: reduce) { .snow-fall, .snow-pile, .snow-specks { display: none; } }
    ` +
    LAYERS.map((layer) => {
      const [dark, light] = flakeImages(layer);
      const { name, tile, seconds } = layer;
      return `
    .snow-${name} { inset: -${tile}px -${SWAY}px 0; background: ${dark} 0 0 / ${tile}px; animation: snow-${name} ${seconds}s steps(${(seconds * FALL_FPS) / FALL_PARTS}) infinite; }
    [data-theme="light"] .snow-${name} { background-image: ${light}; }
    @keyframes snow-${name} { ${fallFrames(tile)} }`;
    }).join("");
  document.head.append(style);

  // Nằm trên nền lụa, dưới chữ, banner và nút.
  const falling = document.createElement("div");
  falling.className = "snow-fall";
  falling.setAttribute("aria-hidden", "true");
  for (const { name } of LAYERS) falling.appendChild(document.createElement("div")).className = `snow-${name}`;
  const canvas = document.createElement("canvas");
  canvas.className = "snow-specks";
  canvas.setAttribute("aria-hidden", "true");
  document.getElementById("home-silk").after(falling, canvas);

  const piles = [...document.querySelectorAll(".btn, .top-controls, .banner-tabs, .app-dock")].map((el) => {
    const svg = document.createElementNS(SVG, "svg");
    svg.setAttribute("class", "snow-pile");
    svg.setAttribute("aria-hidden", "true");
    const path = svg.appendChild(document.createElementNS(SVG, "path"));
    // Đặt cạnh nút chứ không ở trong, vì thanh cuộn ngang cắt mất phần nằm ngoài mép.
    el.after(svg);
    // cover: độ phủ 0 đến 1 của từng cột rộng COLUMN px, về 0 khi chuột gạt qua.
    return { el, svg, path, seed: Math.random() * 100, cover: [], width: 0 };
  });

  function layoutPile(pile) {
    const { el, svg, cover } = pile;
    pile.width = el.offsetWidth;
    svg.style.display = pile.width ? "" : "none";
    if (!pile.width) return;
    pile.corner = Math.min(parseFloat(getComputedStyle(el).borderTopLeftRadius) || 0, el.offsetHeight / 2);
    // Bỏ phần góc bo quá dốc, tuyết không bám được.
    pile.from = pile.corner * 0.3;
    pile.to = pile.width - pile.from;
    svg.style.left = `${el.offsetLeft}px`;
    svg.style.top = `${el.offsetTop - HEADROOM}px`;
    svg.setAttribute("width", pile.width);
    svg.setAttribute("height", HEADROOM + pile.corner);
    const columns = Math.ceil((pile.to - pile.from) / COLUMN) + 1;
    while (cover.length < columns) cover.push(cover.at(-1) || 0);
    cover.length = columns;
    drawPile(pile);
  }

  // Tọa độ tính từ góc trên trái của nút.
  function edgeY({ corner, width }, x) {
    const inset = corner - Math.min(x, width - x);
    return inset > 0 ? corner - Math.sqrt(corner * corner - inset * inset) : 0;
  }

  function pileDepth(pile, x) {
    const along = x - pile.from;
    const taper = Math.sqrt(Math.max(0, Math.min(1, along / 16, (pile.to - x) / 16)));
    const lumps = 5.6 + Math.sin(along / 17 + pile.seed) * 1.7 + Math.sin(along / 7.3 + pile.seed * 2) * 0.8;
    return lumps * taper * pile.cover[Math.round(along / COLUMN)];
  }

  function drawPile(pile) {
    const top = [];
    const bottom = [];
    for (let i = 0; i < pile.cover.length; i += 1) {
      const x = Math.min(pile.from + i * COLUMN, pile.to);
      const y = edgeY(pile, x) + HEADROOM;
      top.push(`${x.toFixed(1)} ${(y - pileDepth(pile, x)).toFixed(1)}`);
      bottom.unshift(`${x.toFixed(1)} ${y.toFixed(1)}`);
    }
    pile.path.setAttribute("d", `M${top.join("L")}L${bottom.join("L")}Z`);
  }

  let growTimer = 0;

  function grow() {
    if (document.hidden) return;
    let growing = false;
    for (const pile of piles) {
      if (!pile.width || pile.cover.every((value) => value === 1)) continue;
      growing = true;
      pile.cover = pile.cover.map((value) => Math.min(1, value + GROW_MS / 1000 / PILE_SECONDS));
      drawPile(pile);
    }
    if (!growing) {
      clearInterval(growTimer);
      growTimer = 0;
    }
  }

  function startGrowing() {
    if (!growTimer && !reducedMotion.matches) growTimer = setInterval(grow, GROW_MS);
  }

  const resizeObserver = new ResizeObserver(() => {
    piles.forEach(layoutPile);
    startGrowing();
  });
  for (const { el } of piles) {
    resizeObserver.observe(el);
    resizeObserver.observe(el.parentElement);
  }

  const ctx = canvas.getContext("2d");
  let specks = [];
  let speckFrame = 0;
  let lastFrame = 0;
  let bandTop = 0;
  let pointer = null;

  function drawSpecks(now) {
    const seconds = Math.min((now - lastFrame) / 1000, 0.05);
    lastFrame = now;
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    specks = specks.filter((speck) => speck.life > 0);
    for (const speck of specks) {
      speck.speedY += 420 * seconds;
      speck.x += speck.speedX * seconds;
      speck.y += speck.speedY * seconds;
      speck.life -= seconds / 0.9;
      ctx.globalAlpha = Math.max(0, speck.life);
      ctx.beginPath();
      ctx.arc(speck.x, speck.y - bandTop, speck.radius, 0, Math.PI * 2);
      ctx.fill();
    }
    speckFrame = specks.length ? requestAnimationFrame(drawSpecks) : 0;
  }

  // Khung vẽ hạt văng chỉ là một dải ngang quanh mép nút vừa quét.
  function startSpecks(edge) {
    bandTop = Math.round(edge - 70);
    canvas.style.top = `${bandTop}px`;
    if (speckFrame) return;
    const scale = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = Math.round(canvas.clientWidth * scale);
    canvas.height = Math.round(canvas.clientHeight * scale);
    ctx.scale(scale, scale);
    ctx.fillStyle = root.dataset.theme === "light" ? "#b4c8e3" : "#eef4fc";
    lastFrame = performance.now();
    speckFrame = requestAnimationFrame(drawSpecks);
  }

  // Gạt tuyết quanh điểm x, mỗi cột còn tuyết văng ra một hạt theo hướng chuột.
  function sweep(pile, box, x, pushX) {
    const reach = 12;
    const first = Math.max(0, Math.ceil((x - reach - pile.from) / COLUMN));
    const final = Math.min(pile.cover.length - 1, Math.floor((x + reach - pile.from) / COLUMN));
    let swept = false;
    for (let i = first; i <= final; i += 1) {
      const at = Math.min(pile.from + i * COLUMN, pile.to);
      const left = Math.max(0, Math.abs(at - x) / reach - 0.5) * 2;
      const cover = pile.cover[i];
      if (cover <= left) continue;
      const depth = pileDepth(pile, at);
      pile.cover[i] = left;
      swept = true;
      if (specks.length >= 160 || Math.random() > (cover - left) * 1.4) continue;
      specks.push({
        x: box.left + at,
        y: box.top + edgeY(pile, at) - depth * Math.random(),
        speedX: pushX + between(-75, 75),
        speedY: between(-200, -50),
        radius: between(0.8, 2.4),
        life: 1,
      });
    }
    return swept;
  }

  function onPointerMove(event) {
    const last = pointer;
    pointer = { x: event.clientX, y: event.clientY, time: event.timeStamp };
    if (reducedMotion.matches || !last || pointer.time - last.time > 120) return;
    const dx = pointer.x - last.x;
    const dy = pointer.y - last.y;
    const seconds = Math.max(0.008, (pointer.time - last.time) / 1000);
    const pushX = Math.max(-220, Math.min(220, (dx / seconds) * 0.25));
    // Chuột đi nhanh thì mỗi lần báo cách nhau xa, nên dò dọc cả quãng đường.
    const steps = Math.ceil(Math.hypot(dx, dy) / 4);
    for (const pile of piles) {
      if (!pile.width) continue;
      const box = pile.el.getBoundingClientRect();
      let swept = false;
      for (let i = 1; i <= steps; i += 1) {
        const x = last.x + (dx * i) / steps - box.left;
        const y = last.y + (dy * i) / steps - box.top;
        if (x < pile.from || x > pile.to) continue;
        const edge = edgeY(pile, x);
        if (y > edge - 14 && y < edge + 6) swept = sweep(pile, box, x, pushX) || swept;
      }
      if (!swept) continue;
      drawPile(pile);
      startGrowing();
      startSpecks(box.top);
    }
  }

  window.addEventListener("pointermove", onPointerMove, { passive: true });
  reducedMotion.addEventListener("change", startGrowing);

  setTimeout(() => {
    window.removeEventListener("pointermove", onPointerMove);
    reducedMotion.removeEventListener("change", startGrowing);
    resizeObserver.disconnect();
    clearInterval(growTimer);
    cancelAnimationFrame(speckFrame);
    for (const node of [style, canvas, falling, ...piles.map((pile) => pile.svg)]) node.remove();
  }, END - Date.now());
})();
