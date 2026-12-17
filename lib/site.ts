/** One place for the site's facts used in metadata, sitemap and structured data. */
export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL || "https://aarma.example").replace(/\/$/, "");
export const SITE_NAME = "Aarma";
export const SITE_TITLE = "Aarma: alert the people you trust, in one tap";
export const SITE_DESCRIPTION =
  "Aarma is a community safety app for The Gambia. Tap SOS to alert your Safety Circle with your live location and the information responders need.";

/** Store links. Leave empty until the apps are published: buttons then say "Coming soon". */
export const APP_STORE_URL = "";
export const GOOGLE_PLAY_URL = "";
