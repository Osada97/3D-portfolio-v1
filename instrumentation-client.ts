import { HISTORY_EVENT } from "./app/_components/desktop/site/constants";

/*
 * Next.js runs this file before its router starts, so this listener is always
 * the first to hear the browser's Back button. An open site can then hold the
 * event with preventDefault(), to play its closing animation before the page
 * changes. See useSiteMotion.ts.
 */
window.addEventListener("popstate", (event) => {
  const notice = new CustomEvent(HISTORY_EVENT, { cancelable: true });
  const allowed = window.dispatchEvent(notice);
  if (!allowed) event.stopImmediatePropagation();
});
