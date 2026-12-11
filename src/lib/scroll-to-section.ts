import type { MouseEvent } from "react";

const MIN_DURATION = 240;
const MAX_DURATION = 520;
const MS_PER_PX = 0.22;

let frame = 0;

function easeInOutCubic(t: number) {
  return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
}

export function scrollDurationFor(distance: number) {
  return Math.min(MAX_DURATION, Math.max(MIN_DURATION, distance * MS_PER_PX));
}

export function scrollToSection(id: string) {
  const target = document.getElementById(id);
  if (!target) return;

  const startY = window.scrollY;
  const maxY = Math.max(0, document.documentElement.scrollHeight - window.innerHeight);
  const endY = Math.min(Math.max(0, target.getBoundingClientRect().top + startY), maxY);
  const distance = Math.abs(endY - startY);

  cancelAnimationFrame(frame);

  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (reduceMotion || distance < 2) {
    window.scrollTo(0, endY);
    return;
  }

  const duration = scrollDurationFor(distance);
  const start = performance.now();

  const step = (now: number) => {
    const progress = Math.min(1, (now - start) / duration);
    window.scrollTo(0, startY + (endY - startY) * easeInOutCubic(progress));
    if (progress < 1) frame = requestAnimationFrame(step);
  };

  frame = requestAnimationFrame(step);
}

export function onSectionLinkClick(event: MouseEvent<HTMLAnchorElement>) {
  if (
    event.defaultPrevented ||
    event.button !== 0 ||
    event.metaKey ||
    event.ctrlKey ||
    event.shiftKey ||
    event.altKey
  ) {
    return;
  }

  const href = event.currentTarget.getAttribute("href") ?? "";
  if (!href.startsWith("#")) return;

  const id = href.slice(1);
  if (!id || !document.getElementById(id)) return;

  event.preventDefault();
  scrollToSection(id);
  window.history.replaceState(window.history.state, "", `#${id}`);
}
