/**
 * PDP second section — the 3 tall images under the product hero (czard.com/products/veni style).
 *
 * When the new images are ready:
 *   1. Put them in  public/images/pdp/<watch>/  named  1.webp, 2.webp, 3.webp
 *      (portrait 2:3, e.g. 1200 x 1800 px, WebP, under ~300 KB each)
 *   2. Set  ready: true  for that watch below.
 * Until then the current watch images are shown, so nothing breaks.
 *
 * Shot order (same as czard):  1 = the watch's own transparent photo (public/watches/<watch>/<watch>.png)
 *                              2 = a craftsman's hands working on the watch (loupe / tweezers)
 *                              3 = the watch on a wrist, lifestyle
 */
const ready = {
  overflow: true,
  cherish: true,
  hush: true,
  ascent: true,
  wildfire: true,
  cadence: true,
};

export function getPdpStripImages(piece) {
  if (ready[piece.id]) {
    // 1 = the watch's own product photo placed on a warm studio backdrop (baked into the image)
    return [1, 2, 3].map((n) => ({ src: `/images/pdp/${piece.id}/${n}.webp`, contain: false }));
  }
  // Fallback: current images
  return [
    { src: piece.images.front, contain: true },
    { src: `/videos/${piece.id}-poster.jpg`, contain: false },
    { src: piece.images.moody, contain: true },
  ];
}
