import { SPARKLE_PATH } from "@/components/brand/logo-paths";

/** Un destello viaja desde el botón pulsado hasta el icono de la bolsa. */
export function flyToBag(from: HTMLElement) {
  const bag = document.querySelector<HTMLElement>("[data-bolsa]");
  if (!bag || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  const a = from.getBoundingClientRect();
  const b = bag.getBoundingClientRect();
  const start = { x: a.left + a.width / 2, y: a.top + a.height / 2 };
  const end = { x: b.left + b.width / 2, y: b.top + b.height / 2 };

  const star = document.createElement("div");
  star.setAttribute("aria-hidden", "true");
  star.style.cssText =
    "position:fixed;left:-14px;top:-14px;width:28px;height:28px;z-index:80;pointer-events:none;color:var(--color-rosa)";
  star.innerHTML = `<svg viewBox="-38 -38 76 76" fill="currentColor"><path d="${SPARKLE_PATH}"/></svg>`;
  document.body.append(star);

  const at = (t: number, scale: number) => {
    const lift = Math.sin(t * Math.PI) * -70;
    const x = start.x + (end.x - start.x) * t;
    const y = start.y + (end.y - start.y) * t + lift;
    return { transform: `translate(${x}px, ${y}px) scale(${scale}) rotate(${t * 180}deg)` };
  };
  const frames = Array.from({ length: 13 }, (_, i) => {
    const t = i / 12;
    return at(t, t < 0.2 ? 0.3 + t * 5 : 1.3 - t * 0.85);
  });
  star.animate(frames, { duration: 850, easing: "cubic-bezier(0.5, 0, 0.2, 1)" }).finished.finally(() => star.remove());
}
