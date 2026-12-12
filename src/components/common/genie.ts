const duration = 500;

function smooth(value: number) {
  const t = Math.max(0, Math.min(1, value));
  return t * t * (3 - 2 * t);
}

// Only the visual copy bends. The original keeps its accessibility semantics.
function createSlices(panel: HTMLElement, trigger?: HTMLElement) {
  const bounds = panel.getBoundingClientRect();
  const button = trigger?.getBoundingClientRect();
  const anchorX = button
    ? button.left + button.width / 2 - bounds.left
    : bounds.width / 2;
  const anchorY =
    (button ? button.top + button.height / 2 : window.innerHeight) - bounds.top;
  const layer = document.createElement("div");
  layer.inert = true;
  layer.className = "genie-layer";
  layer.style.left = bounds.left + "px";
  layer.style.top = bounds.top + "px";

  const copy = panel.cloneNode(true) as HTMLElement;
  copy.removeAttribute("id");
  copy.removeAttribute("popover");
  copy.style.opacity = "1";
  copy.style.height = bounds.height + "px";
  copy
    .querySelectorAll("input")
    .forEach((input) => input.removeAttribute("name"));

  const count = Math.ceil(bounds.height / 2);
  const step = bounds.height / count;
  const slices = Array.from({ length: count }, (_, i) => {
    const strip = document.createElement("div");
    strip.style.width = bounds.width + "px";
    strip.style.height = step + 0.75 + "px";
    const content = copy.cloneNode(true) as HTMLElement;
    content.style.top = -i * step - panel.scrollTop + "px";
    strip.append(content);
    layer.append(strip);
    return strip;
  });
  if (trigger) trigger.after(layer);
  else {
    // The toast's translated live region would offset a fixed descendant.
    layer.style.zIndex = "50";
    document.body.append(layer);
  }

  function paint(progress: number) {
    // The lower edge contracts first, then the top follows it into the anchor.
    function edge(row: number) {
      const delay = (1 - row) * 0.47;
      const pinch = smooth((progress - delay) / 0.53);
      const travel = smooth((progress - delay * 0.55) / 0.74);
      const y = row * bounds.height;
      return {
        x: anchorX * pinch,
        y: y + (anchorY - y) * travel,
        scale: 1 - pinch,
      };
    }
    let start = edge(0);
    slices.forEach((strip, i) => {
      const end = edge((i + 1) / count);
      const skew = (end.x - start.x) / (2 * step);
      const height = (end.y - start.y) / step;
      const width = (start.scale + end.scale) / 2;
      strip.style.transform = `matrix(${width},0,${skew},${height},${start.x},${start.y})`;
      start = end;
    });
  }
  return { paint, remove: () => layer.remove() };
}

export function animateToast(
  message: HTMLElement,
  start: number,
  lifetime: number,
) {
  let frame = 0;
  let timer = 0;
  let slices: ReturnType<typeof createSlices> | undefined;
  function restore() {
    slices?.remove();
    slices = undefined;
    message.style.removeProperty("opacity");
  }
  function paint() {
    const elapsed = performance.now() - start;
    const remaining = lifetime - elapsed;
    if (elapsed >= duration && remaining > duration) {
      restore();
      timer = window.setTimeout(paint, remaining - duration);
      return;
    }
    if (remaining <= 0) {
      slices?.remove();
      message.style.opacity = "0";
      return;
    }
    slices ??= createSlices(message);
    message.style.opacity = "0";
    slices.paint(1 - Math.min(elapsed, remaining) / duration);
    frame = requestAnimationFrame(paint);
  }
  paint();
  window.addEventListener("resize", restore);
  return () => {
    cancelAnimationFrame(frame);
    clearTimeout(timer);
    window.removeEventListener("resize", restore);
    restore();
  };
}

export function attachGenie(panel: HTMLElement, trigger: HTMLElement) {
  let frame = 0;
  let slices: ReturnType<typeof createSlices> | undefined;
  let progress = panel.matches(":popover-open") ? 0 : 1;
  function reset() {
    cancelAnimationFrame(frame);
    slices?.remove();
    slices = undefined;
    panel.style.removeProperty("opacity");
    progress = panel.matches(":popover-open") ? 0 : 1;
  }
  function toggle(event: ToggleEvent) {
    const closing = event.newState === "closed";
    cancelAnimationFrame(frame);
    if (closing && !slices && !progress) slices = createSlices(panel, trigger);
    panel.style.opacity = "0";
    const initial = progress;
    const start = performance.now();
    function animate(now: number) {
      const elapsed = Math.max(0, now - start) / duration;
      progress = initial + (closing ? elapsed : -elapsed);
      if (closing ? progress >= 1 : progress <= 0) {
        reset();
        return;
      }
      slices ??= createSlices(panel, trigger);
      slices.paint(progress);
      frame = requestAnimationFrame(animate);
    }
    frame = requestAnimationFrame(animate);
  }
  panel.addEventListener("beforetoggle", toggle);
  window.addEventListener("resize", reset);
  return () => {
    panel.removeEventListener("beforetoggle", toggle);
    window.removeEventListener("resize", reset);
    reset();
  };
}
