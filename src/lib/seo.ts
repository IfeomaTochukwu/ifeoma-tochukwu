import shareImage from "@/assets/share-image.jpg.asset.json";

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

/** 1200 x 630 share card, served from the published site so preview crawlers can fetch it. */
export const shareImageUrl = `${SITE_URL}${shareImage.url}`;
export const shareImageAlt =
  "Ifeoma Ossai Tochukwu, Executive and Administrative Virtual Assistant. Executive Support, Administrative Support, Workflow Automation.";

/** Share image tags for a page's own head(); never add these to the root layout. */
export function shareImageMeta() {
  return [
    { property: "og:image", content: shareImageUrl },
    { property: "og:image:secure_url", content: shareImageUrl },
    { property: "og:image:type", content: "image/jpeg" },
    { property: "og:image:width", content: "1200" },
    { property: "og:image:height", content: "630" },
    { property: "og:image:alt", content: shareImageAlt },
    { name: "twitter:image", content: shareImageUrl },
    { name: "twitter:image:alt", content: shareImageAlt },
  ];
}
