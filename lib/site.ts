/** One place for the site's facts used in metadata, sitemap and structured data. */
export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL || "https://aarma.example").replace(/\/$/, "");
/**
 * Search engines are kept out unless NEXT_PUBLIC_ALLOW_INDEXING is "true".
 * Leave it unset on temporary addresses; set it once the real domain is live.
 */
export const ALLOW_INDEXING = process.env.NEXT_PUBLIC_ALLOW_INDEXING === "true";
export const SITE_NAME = "Aarma";
export const SITE_TITLE = "Aarma: alert the people you trust, in one tap";
export const SITE_DESCRIPTION =
  "Aarma is a community safety app for The Gambia. Tap SOS to alert your Safety Circle with your live location and the information responders need.";

/** Store links. Leave empty until the apps are published: buttons then say "Coming soon". */
export const APP_STORE_URL = "";
export const GOOGLE_PLAY_URL = "";
