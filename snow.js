// Tuyết rơi mùa lễ, tự tắt khi sang 1/1/2027 theo giờ máy khách.
(() => {
  const END = new Date(2027, 0, 1).getTime();
  if (Date.now() >= END) return;

  const canvas = document.createElement("canvas");
  canvas.setAttribute("aria-hidden", "true");
  // Nằm trên nền lụa, dưới chữ, banner và nút.
  canvas.style.cssText = "position:fixed;inset:0;width:100%;height:100%;z-index:0;pointer-events:none";
  document.getElementById("home-silk").after(canvas);

  const ctx = canvas.getContext("2d");
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
  // Tuyết đọng dày dần trên mép các nút này, đủ dày sau PILE_SECONDS.
  const PILE_SECONDS = 18;
  const COLUMN = 3;
  const piles = [...document.querySelectorAll(".btn, .top-controls, .banner-tabs, .app-dock")].map((el) => ({
    el,
    radius: parseFloat(getComputedStyle(el).borderTopLeftRadius) || 0,
    seed: Math.random() * 100,
    // Độ phủ 0 đến 1 của từng cột rộng COLUMN px, về 0 khi chuột gạt qua.
    cover: [],
  }));
  let shown = [];
  let specks = [];
  let pointer = null;
  let width = 0;
  let height = 0;
  let flakes = [];
  let frame = 0;
  let last = 0;

  // depth 0 là bông ở xa: nhỏ, mờ, rơi chậm.
  function createFlake() {
    const depth = Math.random();
    return {
      x: Math.random() * width,
      y: Math.random() * height,
      radius: 0.8 + depth * 2,
      speed: 22 + depth * 38,
      sway: 6 + Math.random() * 12,
      phase: Math.random() * Math.PI * 2,
      alpha: 0.3 + depth * 0.5,
    };
  }

  function resize() {
    const scale = Math.min(window.devicePixelRatio || 1, 2);
    width = window.innerWidth;
    height = window.innerHeight;
    canvas.width = Math.round(width * scale);
    canvas.height = Math.round(height * scale);
    ctx.setTransform(scale, 0, 0, scale, 0, 0);
    const count = Math.min(120, Math.round((width * height) / 11000));
    flakes = flakes.slice(0, count);
    while (flakes.length < count) flakes.push(createFlake());
  }

  // Cập nhật vị trí nút, vì nút dời chỗ khi đổi ứng dụng, ngôn ngữ hoặc cuộn trang.
  function measurePile(pile, seconds) {
    const box = pile.el.getBoundingClientRect();
    const radius = Math.min(pile.radius, box.height / 2);
    pile.box = box;
    pile.corner = radius;
    // Bỏ phần góc bo quá dốc, tuyết không bám được.
    pile.from = box.left + radius * 0.3;
    pile.to = box.right - radius * 0.3;
    if (!box.width) return;
    const { cover } = pile;
    const columns = Math.ceil((pile.to - pile.from) / COLUMN) + 1;
    while (cover.length < columns) cover.push(cover.at(-1) || 0);
    for (let i = 0; i < cover.length; i += 1) cover[i] = Math.min(1, cover[i] + seconds / PILE_SECONDS);
  }

  function edgeY(pile, x) {
    const { box, corner } = pile;
    const inset = corner - Math.min(x - box.left, box.right - x);
    return inset > 0 ? box.top + corner - Math.sqrt(corner * corner - inset * inset) : box.top;
  }

  function pileDepth(pile, x) {
    const along = x - pile.from;
    const taper = Math.sqrt(Math.min(1, along / 16, (pile.to - x) / 16));
    const lumps = 5.6 + Math.sin(along / 17 + pile.seed) * 1.7 + Math.sin(along / 7.3 + pile.seed * 2) * 0.8;
    return Math.max(0, lumps * taper * pile.cover[Math.round(along / COLUMN)]);
  }

  function drawPile(pile) {
    const steps = Math.ceil((pile.to - pile.from) / COLUMN);
    const at = (i) => Math.min(pile.from + i * COLUMN, pile.to);
    ctx.beginPath();
    for (let i = 0; i <= steps; i += 1) ctx.lineTo(at(i), edgeY(pile, at(i)) - pileDepth(pile, at(i)));
    for (let i = steps; i >= 0; i -= 1) ctx.lineTo(at(i), edgeY(pile, at(i)));
    ctx.fill();
  }

  // Gạt tuyết quanh điểm x, mỗi cột còn tuyết văng ra một hạt theo hướng chuột.
  function sweep(pile, x, pushX) {
    const reach = 12;
    const first = Math.max(0, Math.ceil((x - reach - pile.from) / COLUMN));
    const final = Math.min(pile.cover.length - 1, Math.floor((Math.min(x + reach, pile.to) - pile.from) / COLUMN));
    for (let i = first; i <= final; i += 1) {
      const at = pile.from + i * COLUMN;
      const left = Math.max(0, Math.abs(at - x) / reach - 0.5) * 2;
      const cover = pile.cover[i];
      if (cover <= left) continue;
      const depth = pileDepth(pile, at);
      pile.cover[i] = left;
      if (specks.length >= 160 || Math.random() > (cover - left) * 1.4) continue;
      specks.push({
        x: at,
        y: edgeY(pile, at) - depth * Math.random(),
        speedX: pushX + (Math.random() - 0.5) * 150,
        speedY: -50 - Math.random() * 150,
        radius: 0.8 + Math.random() * 1.6,
        life: 1,
      });
    }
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
    for (let i = 1; i <= steps; i += 1) {
      const x = last.x + (dx * i) / steps;
      const y = last.y + (dy * i) / steps;
      for (const pile of shown) {
        if (x < pile.from || x > pile.to) continue;
        const edge = edgeY(pile, x);
        if (y > edge - 14 && y < edge + 6) sweep(pile, x, pushX);
      }
    }
  }

  function drawSpecks(seconds) {
    specks = specks.filter((speck) => speck.life > 0);
    for (const speck of specks) {
      speck.speedY += 420 * seconds;
      speck.x += speck.speedX * seconds;
      speck.y += speck.speedY * seconds;
      speck.life -= seconds / 0.9;
      ctx.globalAlpha = Math.max(0, speck.life);
      ctx.beginPath();
      ctx.arc(speck.x, speck.y, speck.radius, 0, Math.PI * 2);
      ctx.fill();
    }
  }

  function tick(now) {
    if (Date.now() >= END) {
      canvas.remove();
      return;
    }
    // Quay lại tab sau lúc ẩn thì tuyết rơi tiếp, không nhảy một đoạn dài.
    const seconds = Math.min((now - last) / 1000, 0.05);
    last = now;
    ctx.clearRect(0, 0, width, height);
    const light = document.documentElement.dataset.theme === "light";
    for (const pile of piles) measurePile(pile, seconds);
    shown = piles.filter((pile) => pile.box.width);
    ctx.fillStyle = light ? "#7c97bd" : "#ffffff";
    for (const flake of flakes) {
      const before = flake.y;
      flake.y += flake.speed * seconds;
      flake.phase += seconds * 0.8;
      const x = flake.x + Math.sin(flake.phase) * flake.sway;
      const landed = shown.some((pile) => {
        if (x <= pile.from || x >= pile.to) return false;
        const surface = edgeY(pile, x) - pileDepth(pile, x);
        return before < surface && flake.y >= surface;
      });
      if (landed || flake.y > height + 4) {
        flake.y = -4;
        flake.x = Math.random() * width;
        continue;
      }
      ctx.globalAlpha = flake.alpha;
      ctx.beginPath();
      ctx.arc(x, flake.y, flake.radius, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.globalAlpha = 1;
    ctx.fillStyle = light ? "#b4c8e3" : "#eef4fc";
    shown.forEach(drawPile);
    drawSpecks(seconds);
    frame = requestAnimationFrame(tick);
  }

  function update() {
    cancelAnimationFrame(frame);
    canvas.hidden = reducedMotion.matches;
    if (!reducedMotion.matches) frame = requestAnimationFrame(tick);
  }

  resize();
  update();
  window.addEventListener("resize", resize);
  window.addEventListener("pointermove", onPointerMove, { passive: true });
  reducedMotion.addEventListener("change", update);
})();
