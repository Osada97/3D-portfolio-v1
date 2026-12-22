import https from "node:https";
import type { IncomingHttpHeaders } from "node:http";
import { isIP } from "node:net";
import { publicLookup } from "./publicLookup";

const MAX_REDIRECTS = 5;
const TIMEOUT_MS = 6_000;

/** Only normal https sites: no logins, odd ports or bare IP addresses. */
function isAllowedUrl(url: URL) {
  const host = url.hostname.replace(/^\[|\]$/g, "");
  return (
    url.protocol === "https:" &&
    url.port === "" &&
    url.username === "" &&
    url.password === "" &&
    isIP(host) === 0
  );
}

/** Asks for a page, but reads only the headers and then hangs up. */
function fetchHeaders(url: URL, signal: AbortSignal) {
  return new Promise<{ status: number; headers: IncomingHttpHeaders }>(
    (resolve, reject) => {
      const request = https.get(
        url,
        {
          lookup: publicLookup,
          signal,
          headers: {
            accept: "text/html",
            "user-agent": "Mozilla/5.0 (compatible; embed-check)",
          },
        },
        (response) => {
          resolve({
            status: response.statusCode ?? 0,
            headers: response.headers,
          });
          response.destroy();
        },
      );
      request.on("error", reject);
    },
  );
}

/** Sites say who may put them in a frame with one of these two headers. */
export function allowsFraming(headers: IncomingHttpHeaders) {
  const policies = String(headers["content-security-policy"] ?? "")
    .split(/[;,]/)
    .map((directive) => directive.trim().toLowerCase().split(/\s+/))
    .filter(([name]) => name === "frame-ancestors");

  // When frame-ancestors is there, browsers ignore the older header.
  if (policies.length > 0) {
    return policies.every((sources) =>
      sources.some((source) => source === "*" || source === "https:"),
    );
  }
  return headers["x-frame-options"] === undefined;
}

/** True when a site can be shown in an iframe on another website. */
export async function isEmbeddable(address: string): Promise<boolean> {
  const signal = AbortSignal.timeout(TIMEOUT_MS);

  try {
    let url = new URL(address);
    for (let hop = 0; hop <= MAX_REDIRECTS; hop++) {
      if (!isAllowedUrl(url)) return false;

      const { status, headers } = await fetchHeaders(url, signal);
      const redirect = status >= 300 && status < 400 && headers.location;
      if (!redirect) return status < 400 && allowsFraming(headers);
      url = new URL(redirect, url);
    }
  } catch {
    // Not a real address, not public, too slow or offline.
  }
  return false;
}
