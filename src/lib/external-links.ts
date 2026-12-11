const externalUrlPattern = /^https?:\/\//i;

export function isExternalUrl(href: string) {
  return externalUrlPattern.test(href);
}

/** Props that make a link open in a real new browser tab, even from inside an iframe preview. */
export function externalLinkProps(href: string) {
  if (!isExternalUrl(href)) {
    return { target: "_self" as const };
  }

  return {
    target: "_blank" as const,
    rel: "noopener noreferrer external",
    referrerPolicy: "no-referrer" as const,
  };
}
