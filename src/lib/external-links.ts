import type { MouseEvent } from "react";

const externalUrlPattern = /^https?:\/\//i;

export function openExternalLink(event: MouseEvent<HTMLAnchorElement>, href: string) {
  if (!externalUrlPattern.test(href)) {
    return;
  }

  event.preventDefault();

  try {
    if (window.top && window.top !== window.self) {
      window.top.location.href = href;
      return;
    }
  } catch {
    // Fall back to same-window navigation below.
  }

  try {
    const openedWindow = window.open(href, "_blank", "noopener,noreferrer");

    if (openedWindow) {
      openedWindow.opener = null;
      openedWindow.focus();
      return;
    }
  } catch {
    // Fall back to same-window navigation below.
  }

  window.location.href = href;
}