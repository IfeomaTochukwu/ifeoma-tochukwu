import type { MouseEvent } from "react";

const externalUrlPattern = /^https?:\/\//i;

export function openExternalLink(event: MouseEvent<HTMLAnchorElement>, href: string) {
  if (!externalUrlPattern.test(href)) {
    return;
  }

  event.preventDefault();

  let openedWindow: Window | null = null;

  try {
    openedWindow = window.open(href, "_blank", "noopener,noreferrer");
  } catch {
    openedWindow = null;
  }

  if (openedWindow) {
    openedWindow.opener = null;
    openedWindow.focus();
    return;
  }

  try {
    if (window.top && window.top !== window.self) {
      window.top.location.href = href;
      return;
    }
  } catch {
    // Fall back to same-window navigation below.
  }

  window.location.href = href;
}