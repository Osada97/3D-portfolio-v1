import { prefersReducedMotion } from "../os/motion";
import type { Rect } from "../os/types";
import {
  SCENE_ATTRIBUTE,
  SITE_EASING,
  SITE_FADE_MS,
  SITE_MOVE_MS,
  SITE_RADIUS,
} from "./constants";

const FULL_SCREEN = "inset(0px 0px 0px 0px round 0px)";

/** The monitor while a site is in front of it: smaller and darker. */
const SCENE_AT_REST = { scale: "1", opacity: "1" };
const SCENE_BEHIND = { scale: "0.95", opacity: "0.3" };

/** Cuts a full-screen element down to a rectangle, measured from each edge. */
function clipTo({ top, right, bottom, left }: Rect) {
  const fromRight = window.innerWidth - right;
  const fromBottom = window.innerHeight - bottom;
  return `inset(${top}px ${fromRight}px ${fromBottom}px ${left}px round ${SITE_RADIUS})`;
}

export function stopAnimations(element: Element | null) {
  element?.getAnimations().forEach((animation) => animation.cancel());
}

/** Grows a site out of a rectangle, while the monitor moves back. */
export function growSite(site: HTMLElement, from: Rect) {
  if (prefersReducedMotion()) {
    site.animate({ opacity: [0, 1] }, SITE_FADE_MS);
    return;
  }

  const timing = { duration: SITE_MOVE_MS, easing: SITE_EASING };
  site.animate(
    [
      { clipPath: clipTo(from), opacity: 0 },
      { opacity: 1, offset: 0.3 },
      { clipPath: FULL_SCREEN, opacity: 1 },
    ],
    timing,
  );
  getScene()?.animate([SCENE_AT_REST, SCENE_BEHIND], timing);
}

/**
 * Shrinks a site into a rectangle, while the monitor comes forward. The result
 * is true at the end, or false when something else stopped the animation.
 */
export async function shrinkSite(
  site: HTMLElement,
  getTarget: () => Rect | null,
) {
  const scene = getScene();

  // If the site is still growing, turn around from where it is now.
  const { clipPath, opacity } = getComputedStyle(site);
  const now = {
    clipPath: clipPath === "none" ? FULL_SCREEN : clipPath,
    opacity,
  };
  const sceneNow = scene?.getAnimations().length
    ? {
        scale: getComputedStyle(scene).scale,
        opacity: getComputedStyle(scene).opacity,
      }
    : SCENE_BEHIND;
  stopAnimations(site);
  stopAnimations(scene);

  // Measure now: the monitor has its normal size again.
  const target = getTarget();
  const moves = target !== null && !prefersReducedMotion();

  // "forwards" keeps the site hidden until the router has removed it.
  const animation = moves
    ? site.animate(
        [
          now,
          { opacity: 1, offset: 0.6 },
          { clipPath: clipTo(target), opacity: 0 },
        ],
        { duration: SITE_MOVE_MS, easing: SITE_EASING, fill: "forwards" },
      )
    : site.animate(
        { opacity: [opacity, "0"] },
        { duration: SITE_FADE_MS, fill: "forwards" },
      );
  if (moves) {
    scene?.animate([sceneNow, SCENE_AT_REST], {
      duration: SITE_MOVE_MS,
      easing: SITE_EASING,
    });
  }

  return animation.finished.then(
    () => true,
    () => false,
  );
}

function getScene() {
  return document.querySelector(`[${SCENE_ATTRIBUTE}]`);
}
