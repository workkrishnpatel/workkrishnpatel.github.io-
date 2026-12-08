(() => {
  const stage = document.getElementById("portrait-stage");
  const frame = document.getElementById("portrait-frame");
  const sheen = document.getElementById("portrait-sheen");
  if (!stage || !frame) return;

  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
  let hovering = false;
  let targetX = 0;
  let targetY = 0;
  let currentX = 0;
  let currentY = 0;
  let raf = 0;

  function setSheen(mx, my) {
    if (!sheen) return;
    sheen.style.setProperty("--mx", `${mx}%`);
    sheen.style.setProperty("--my", `${my}%`);
  }

  function animate() {
    currentX += (targetX - currentX) * 0.12;
    currentY += (targetY - currentY) * 0.12;

    if (!reduceMotion.matches) {
      frame.style.transform = `rotateX(${currentY}deg) rotateY(${currentX}deg) translateZ(12px)`;
    }

    if (
      hovering ||
      Math.abs(targetX - currentX) > 0.05 ||
      Math.abs(targetY - currentY) > 0.05
    ) {
      raf = requestAnimationFrame(animate);
    } else {
      raf = 0;
      if (!hovering && !reduceMotion.matches) {
        frame.style.transform = "";
      }
    }
  }

  function ensureAnim() {
    if (!raf && !reduceMotion.matches) {
      raf = requestAnimationFrame(animate);
    }
  }

  stage.addEventListener("pointerenter", () => {
    hovering = true;
    frame.style.animationPlayState = "paused";
    ensureAnim();
  });

  stage.addEventListener("pointerleave", () => {
    hovering = false;
    targetX = 0;
    targetY = 0;
    frame.style.animationPlayState = "running";
    setSheen(30, 25);
    ensureAnim();
  });

  stage.addEventListener("pointermove", (e) => {
    if (reduceMotion.matches) return;
    const rect = stage.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;
    targetX = (px - 0.5) * 18;
    targetY = (0.5 - py) * 14;
    setSheen(px * 100, py * 100);
    ensureAnim();
  });

  reduceMotion.addEventListener("change", (e) => {
    if (e.matches) {
      frame.style.transform = "";
      frame.style.animation = "none";
      if (raf) {
        cancelAnimationFrame(raf);
        raf = 0;
      }
    } else {
      frame.style.animation = "";
    }
  });

  if (reduceMotion.matches) {
    frame.style.animation = "none";
  }
})();
