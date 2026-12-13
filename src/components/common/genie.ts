const duration = 500;

function smooth(value: number) {
  const t = Math.max(0, Math.min(1, value));
  return t * t * (3 - 2 * t);
}

// Only the visual copy bends. The native popover owns focus and dismissal.
function createSlices(panel: HTMLElement, trigger: HTMLElement) {
  const bounds = panel.getBoundingClientRect();
  const button = trigger.getBoundingClientRect();
  const anchorX = button.left + button.width / 2 - bounds.left;
  const anchorY = button.top + button.height / 2 - bounds.top;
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
  trigger.after(layer);

  function paint(progress: number) {
    // The lower edge contracts first, then the top follows it into the button.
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
