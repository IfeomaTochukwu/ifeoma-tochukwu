/** Shared values for search metadata and structured data. */
export const SITE_URL = "https://ifeoma-tochukwu.lovable.app";
export const PERSON_ID = `${SITE_URL}/#person`;
export const WEBSITE_ID = `${SITE_URL}/#website`;

/**
 * Ownership codes for search tools. Paste only the code from the meta tag each
 * tool gives you (the value of content="..."). Empty codes add no tag.
 */
export const siteVerification = {
  google: "",
  bing: "",
};

export function verificationMeta() {
  const meta: { name: string; content: string }[] = [];
  if (siteVerification.google) {
    meta.push({ name: "google-site-verification", content: siteVerification.google });
  }
  if (siteVerification.bing) {
    meta.push({ name: "msvalidate.01", content: siteVerification.bing });
  }
  return meta;
}
