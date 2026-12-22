/** Matches google.com and country versions such as google.co.uk. */
const GOOGLE = /^(www\.)?google\.[a-z.]+$/;
const YOUTUBE = /^((www|m)\.)?youtube\.com$/;

/**
 * Some sites block frames on their normal address, but have another one that
 * is made for them. Returns that address, or the same one when there is none.
 */
export function toEmbedUrl(address: string) {
  const url = new URL(address);

  if (
    GOOGLE.test(url.hostname) &&
    ["/", "/webhp", "/search"].includes(url.pathname)
  ) {
    if (url.pathname === "/") url.pathname = "/webhp";
    url.hostname = url.hostname.replace(/^(www\.)?/, "www.");
    url.searchParams.set("igu", "1");
    return url.href;
  }

  const video =
    url.hostname === "youtu.be"
      ? url.pathname.slice(1)
      : YOUTUBE.test(url.hostname) && url.pathname === "/watch"
        ? url.searchParams.get("v")
        : null;
  if (video) {
    return `https://www.youtube.com/embed/${encodeURIComponent(video)}`;
  }

  return url.href;
}
