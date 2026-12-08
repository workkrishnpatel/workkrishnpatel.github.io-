(() => {
  const canvas = document.getElementById("neural-canvas");
  if (!canvas) return;

  const ctx = canvas.getContext("2d", { alpha: true });
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

  const MATH_GLYPHS = ["?", "?", "?", "?", "?", "?", "?", "?"];
  const CYAN = "56, 189, 248";
  const PURPLE = "129, 140, 248";

  let width = 0;
  let height = 0;
  let dpr = 1;
  let nodes = [];
  let glyphs = [];
  let raf = 0;
  let lastTs = 0;
  let mouse = { x: null, y: null, active: false };
  let running = !reduceMotion.matches;

  function resize() {
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    width = window.innerWidth;
    height = window.innerHeight;
    canvas.width = Math.floor(width * dpr);
    canvas.height = Math.floor(height * dpr);
    canvas.style.width = `${width}px`;
    canvas.style.height = `${height}px`;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    seed();
  }

  function seed() {
    const area = width * height;
    const nodeCount = Math.max(28, Math.min(70, Math.floor(area / 22000)));
    const glyphCount = Math.max(8, Math.min(18, Math.floor(area / 90000)));

    nodes = Array.from({ length: nodeCount }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      vx: (Math.random() - 0.5) * 0.28,
      vy: (Math.random() - 0.5) * 0.28,
      r: 1.2 + Math.random() * 1.8,
      pulse: Math.random() * Math.PI * 2,
    }));

    glyphs = Array.from({ length: glyphCount }, () => ({
      char: MATH_GLYPHS[Math.floor(Math.random() * MATH_GLYPHS.length)],
      x: Math.random() * width,
      y: Math.random() * height,
      depth: 0.25 + Math.random() * 0.75,
      drift: 0.15 + Math.random() * 0.35,
      phase: Math.random() * Math.PI * 2,
      size: 14 + Math.random() * 22,
      alpha: 0.05 + Math.random() * 0.1,
    }));
  }

  function step(dt) {
    const mx = mouse.active ? mouse.x : null;
    const my = mouse.active ? mouse.y : null;

    for (const n of nodes) {
      if (mx != null) {
        const dx = mx - n.x;
        const dy = my - n.y;
        const dist = Math.hypot(dx, dy) || 1;
        if (dist < 180) {
          const force = (180 - dist) / 180;
          n.vx += (dx / dist) * force * 0.045;
          n.vy += (dy / dist) * force * 0.045;
        } else if (dist < 320) {
          n.vx -= (dx / dist) * 0.008;
          n.vy -= (dy / dist) * 0.008;
        }
      }

      n.x += n.vx * dt;
      n.y += n.vy * dt;
      n.pulse += 0.02 * dt;

      const speed = Math.hypot(n.vx, n.vy);
      if (speed > 1.1) {
        n.vx *= 0.96;
        n.vy *= 0.96;
      }

      if (n.x < -20) n.x = width + 20;
      if (n.x > width + 20) n.x = -20;
      if (n.y < -20) n.y = height + 20;
      if (n.y > height + 20) n.y = -20;
    }

    for (const g of glyphs) {
      g.phase += 0.01 * dt * g.drift;
      g.x += Math.sin(g.phase) * 0.08 * g.depth * dt;
      g.y += Math.cos(g.phase * 0.7) * 0.06 * g.depth * dt;
      if (mouse.active) {
        g.x += (mouse.x - width / 2) * 0.00015 * g.depth * dt;
        g.y += (mouse.y - height / 2) * 0.00015 * g.depth * dt;
      }
      if (g.x < -40) g.x = width + 40;
      if (g.x > width + 40) g.x = -40;
      if (g.y < -40) g.y = height + 40;
      if (g.y > height + 40) g.y = -40;
    }
  }

  function drawStatic() {
    ctx.clearRect(0, 0, width, height);
    ctx.fillStyle = "#070B14";
    ctx.fillRect(0, 0, width, height);

    for (const g of glyphs) {
      ctx.globalAlpha = g.alpha + 0.04;
      ctx.fillStyle = `rgb(${PURPLE})`;
      ctx.font = `${g.size}px "JetBrains Mono", monospace`;
      ctx.fillText(g.char, g.x, g.y);
    }

    const linkDist = Math.min(140, width * 0.12);
    for (let i = 0; i < nodes.length; i++) {
      for (let j = i + 1; j < nodes.length; j++) {
        const a = nodes[i];
        const b = nodes[j];
        const d = Math.hypot(a.x - b.x, a.y - b.y);
        if (d < linkDist) {
          const alpha = (1 - d / linkDist) * 0.28;
          ctx.strokeStyle = `rgba(${CYAN}, ${alpha})`;
          ctx.lineWidth = 1;
          ctx.beginPath();
          ctx.moveTo(a.x, a.y);
          ctx.lineTo(b.x, b.y);
          ctx.stroke();
        }
      }
    }

    for (const n of nodes) {
      ctx.beginPath();
      ctx.fillStyle = `rgba(${CYAN}, 0.75)`;
      ctx.arc(n.x, n.y, n.r, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.globalAlpha = 1;
  }

  function draw() {
    ctx.clearRect(0, 0, width, height);

    for (const g of glyphs) {
      ctx.globalAlpha = g.alpha;
      ctx.fillStyle = g.depth > 0.55 ? `rgb(${CYAN})` : `rgb(${PURPLE})`;
      ctx.font = `${g.size}px "JetBrains Mono", monospace`;
      ctx.fillText(g.char, g.x, g.y);
    }
    ctx.globalAlpha = 1;

    const linkDist = Math.min(150, Math.max(110, width * 0.11));
    for (let i = 0; i < nodes.length; i++) {
      const a = nodes[i];
      for (let j = i + 1; j < nodes.length; j++) {
        const b = nodes[j];
        const d = Math.hypot(a.x - b.x, a.y - b.y);
        if (d >= linkDist) continue;
        const alpha = (1 - d / linkDist) * 0.35;
        ctx.strokeStyle = `rgba(${i % 2 ? PURPLE : CYAN}, ${alpha})`;
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.moveTo(a.x, a.y);
        ctx.lineTo(b.x, b.y);
        ctx.stroke();
      }

      if (mouse.active) {
        const md = Math.hypot(a.x - mouse.x, a.y - mouse.y);
        if (md < 200) {
          ctx.strokeStyle = `rgba(${CYAN}, ${(1 - md / 200) * 0.45})`;
          ctx.beginPath();
          ctx.moveTo(a.x, a.y);
          ctx.lineTo(mouse.x, mouse.y);
          ctx.stroke();
        }
      }
    }

    for (const n of nodes) {
      const glow = 0.55 + Math.sin(n.pulse) * 0.25;
      ctx.beginPath();
      ctx.fillStyle = `rgba(${CYAN}, ${glow})`;
      ctx.shadowColor = `rgba(${CYAN}, 0.55)`;
      ctx.shadowBlur = 8;
      ctx.arc(n.x, n.y, n.r, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.shadowBlur = 0;
  }

  function frame(ts) {
    if (!running) return;
    if (!lastTs) lastTs = ts;
    const dt = Math.min(2.5, (ts - lastTs) / (1000 / 60));
    lastTs = ts;
    step(dt);
    draw();
    raf = requestAnimationFrame(frame);
  }

  function start() {
    if (raf) cancelAnimationFrame(raf);
    lastTs = 0;
    if (running) {
      raf = requestAnimationFrame(frame);
    } else {
      drawStatic();
    }
  }

  function onPointer(e) {
    const point = e.touches ? e.touches[0] : e;
    if (!point) return;
    mouse.x = point.clientX;
    mouse.y = point.clientY;
    mouse.active = true;
  }

  function onLeave() {
    mouse.active = false;
  }

  window.addEventListener("resize", () => {
    resize();
    if (!running) drawStatic();
  });

  window.addEventListener("mousemove", onPointer, { passive: true });
  window.addEventListener("touchmove", onPointer, { passive: true });
  window.addEventListener("mouseleave", onLeave);
  window.addEventListener("touchend", onLeave);

  reduceMotion.addEventListener("change", (e) => {
    running = !e.matches;
    start();
  });

  resize();
  start();
})();
