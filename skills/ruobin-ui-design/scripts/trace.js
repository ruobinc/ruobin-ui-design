// Evaluate as a function. Sample only the requested element, never text.
([selector, duration = 1200]) => new Promise((resolve, reject) => {
  if (!Number.isFinite(duration) || duration <= 0 || duration > 10000)
    return reject(new RangeError('Use a duration in (0, 10000] ms'));
  document.querySelector(selector); // Validate before scheduling.
  const frames = [];
  const start = performance.now();
  let id;
  const timeout = setTimeout(() => {
    cancelAnimationFrame(id);
    resolve({frames, interrupted: true});
  }, duration + 500);
  function sample(now) {
    const t = Math.max(0, now - start);
    const el = document.querySelector(selector);
    if (el) {
      const {x, y, width, height} = el.getBoundingClientRect();
      frames.push({t, x, y, width, height, opacity: getComputedStyle(el).opacity});
    } else frames.push({t, missing: true});
    if (t < duration) id = requestAnimationFrame(sample);
    else {
      clearTimeout(timeout);
      resolve({frames, interrupted: false});
    }
  }
  id = requestAnimationFrame(sample);
})
