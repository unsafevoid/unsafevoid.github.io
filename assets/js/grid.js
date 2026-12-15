(() => {
  const height = 260;
  const page = document.getElementById("page");
  if (!page) return;

  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const grids = [...document.querySelectorAll(".grid")].map((svg) => ({
    path: svg.querySelector("[data-grid-path]"),
    marker: svg.querySelector("[data-grid-marker]"),
    current: { x: 640, y: 380, amount: 0 },
    target: { x: 640, y: 380, amount: 0 },
  }));
  let pointer = null;
  let frame = 0;

  function draw(grid) {
    const { x, y, amount } = grid.current;
    const spread = 310 - 150 * amount;
    const strength = 0.78 + 0.08 * amount;
    let path = "";
    const point = (px, py) => {
      const dx = px - x;
      const dy = py - y;
      const scale = 1 - strength * Math.exp(-((dx * dx + dy * dy) / (spread * spread)));
      return `${Math.round(x + dx * scale)} ${Math.round(y + dy * scale)}`;
    };

    for (let px = -300; px <= 1580; px += 48) {
      for (let py = -200; py <= 460; py += 26) path += `${py === -200 ? "M" : "L"}${point(px, py)}`;
    }
    for (let py = -200; py <= 460; py += 26) {
      for (let px = -300; px <= 1580; px += 36) path += `${px === -300 ? "M" : "L"}${point(px, py)}`;
    }

    grid.path.setAttribute("d", path);
    grid.marker.setAttribute("cx", Math.round(x));
    grid.marker.setAttribute("cy", Math.round(y));
    grid.marker.setAttribute("opacity", amount.toFixed(2));
  }

  function aim() {
    if (!pointer) return;
    const bounds = page.getBoundingClientRect();
    const scale = Math.max(bounds.width / 1280, 1);
    const x = Math.min(1280, Math.max(0, 640 + (pointer.x - bounds.left - bounds.width / 2) / scale));
    const y = pointer.y - bounds.top;

    grids.forEach((grid, index) => {
      const isTop = index === 0;
      const inside = isTop ? y >= 0 && y <= height : y <= bounds.height && y >= bounds.height - height;
      grid.target = {
        x,
        y: inside ? (isTop ? 130 + (y - 130) / scale : height - (130 + (y - (bounds.height - height) - 130) / scale)) : 380,
        amount: inside ? 1 : 0,
      };
    });
    schedule();
  }

  function animate() {
    frame = 0;
    let moving = false;
    grids.forEach((grid) => {
      const factor = reducedMotion ? 1 : 0.1;
      ["x", "y", "amount"].forEach((key) => {
        const difference = grid.target[key] - grid.current[key];
        if (Math.abs(difference) > (key === "amount" ? 0.01 : 0.2)) {
          grid.current[key] += difference * factor;
          moving = true;
        }
      });
      draw(grid);
    });
    if (moving) schedule();
  }

  function schedule() {
    if (!frame) frame = requestAnimationFrame(animate);
  }

  document.addEventListener("pointermove", (event) => {
    pointer = { x: event.clientX, y: event.clientY };
    aim();
  }, { passive: true });
  window.addEventListener("scroll", aim, { passive: true });
  document.documentElement.addEventListener("mouseleave", () => {
    pointer = null;
    grids.forEach((grid) => { grid.target = { x: 640, y: 380, amount: 0 }; });
    schedule();
  });

  grids.forEach(draw);
})();
