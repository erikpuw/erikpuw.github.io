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
  const piles = [...document.querySelectorAll(".btn, .top-controls, .banner-tabs, .app-dock")].map((el) => ({
    el,
    radius: parseFloat(getComputedStyle(el).borderTopLeftRadius) || 0,
    seed: Math.random() * 100,
    grown: 0,
  }));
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
    if (box.width) pile.grown = Math.min(1, pile.grown + seconds / PILE_SECONDS);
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
    return Math.max(0, lumps * taper * pile.grown);
  }

  function drawPile(pile) {
    const steps = Math.ceil((pile.to - pile.from) / 3);
    const at = (i) => pile.from + ((pile.to - pile.from) * i) / steps;
    ctx.beginPath();
    for (let i = 0; i <= steps; i += 1) ctx.lineTo(at(i), edgeY(pile, at(i)) - pileDepth(pile, at(i)));
    for (let i = steps; i >= 0; i -= 1) ctx.lineTo(at(i), edgeY(pile, at(i)));
    ctx.fill();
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
    const shown = piles.filter((pile) => pile.box.width);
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
  reducedMotion.addEventListener("change", update);
})();
