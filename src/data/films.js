/**
 * Watch films that exist in /public/videos (static site — no server to check the folder).
 * When you add or remove a film, update this list. File name must be /public/videos/<id>.mp4
 */
export const AVAILABLE_FILMS = ["overflow", "cherish", "hush", "ascent", "wildfire", "cadence"];

/**
 * Product page (PDP) video banner — the looping video under the 3-image strip.
 * PDP films live in /public/videos/pdp/<watch>.mp4 (muted, loop). Poster: /public/videos/pdp/<watch>-poster.jpg
 */
export const PDP_BANNER_VIDEOS = {
  overflow: "/videos/pdp/overflow.mp4",
  cherish: "/videos/pdp/cherish.mp4",
  hush: "/videos/pdp/hush.mp4",
  ascent: "/videos/pdp/ascent.mp4",
  wildfire: "/videos/pdp/wildfire.mp4",
  cadence: "/videos/pdp/cadence.mp4",
};
