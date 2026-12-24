/**
 * Real screenshot of a project's live website, via thum.io's free
 * screenshot service. Tested 2026-12-24 against fidetv.online,
 * godspalaceevangelicalministryworldwide.org, climaterranexus.org and
 * attendix.fidetv.online: all returned a real 800x400 PNG of the live
 * homepage (1-5s first capture, ~1s cached). WordPress mShots returned
 * a "generating" placeholder GIF on first hit and Microlink returned
 * multi-MB 2560px images, so thum.io is the primary service.
 *
 * This replaces GitHub OpenGraph repository images, which showed the
 * repo card instead of the actual website Fidelis built.
 */
export function liveScreenshotUrl(liveUrl: string, width = 800): string {
  const clean = liveUrl.trim();
  // thum.io takes the target URL as the tail of the path. Encode only
  // characters that would break out of the path (query/hash/space);
  // the scheme and host must stay readable for the service.
  const safe = clean.replace(/\?/g, '%3F').replace(/#/g, '%23').replace(/ /g, '%20');
  return `https://image.thum.io/get/width/${width}/crop/600/noanimate/${safe}`;
}
