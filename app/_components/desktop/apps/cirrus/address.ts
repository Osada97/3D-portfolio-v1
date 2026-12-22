import type { Page } from "./tabsReducer";

export const NEW_TAB_ADDRESS = "cirrus://newtab";
const SEARCH_URL = "https://www.google.com/search?q=";

const HAS_PROTOCOL = /^https?:\/\//i;
/** "github.com", "site.dev/page" or "localhost:3000", with no spaces. */
const LOOKS_LIKE_HOST =
  /^([^\s/?#@:]+\.[a-z]{2,}|localhost)(:\d+)?([/?#]\S*)?$/i;

function parseUrl(text: string): URL | null {
  if (!HAS_PROTOCOL.test(text) && !LOOKS_LIKE_HOST.test(text)) return null;
  const address = HAS_PROTOCOL.test(text) ? text : `https://${text}`;
  return URL.canParse(address) ? new URL(address) : null;
}

export function getHost(url: string) {
  return new URL(url).host.replace(/^www\./, "");
}

export function createExternalPage(url: string, title = getHost(url)): Page {
  return { kind: "external", title, url };
}

/** Turns what was typed into a page: an address, or else a web search. */
export function resolveInput(input: string): Page | null {
  const text = input.trim();
  if (!text) return null;
  if (text.toLowerCase() === NEW_TAB_ADDRESS) return { kind: "newTab" };

  const url = parseUrl(text);
  if (url) return createExternalPage(url.href);
  return createExternalPage(SEARCH_URL + encodeURIComponent(text), text);
}

/** What the address bar shows for a page. */
export function getAddress(page: Page) {
  if (page.kind === "newTab") return NEW_TAB_ADDRESS;
  return page.url.replace(HAS_PROTOCOL, "").replace(/\/$/, "");
}
