type MovableParent = Element & {
  /** New in browsers: moves a node without resetting what is inside it. */
  moveBefore?: (node: Element, child: Node | null) => void;
};

/**
 * Moves an element to a new parent and keeps what is inside it as it was.
 *
 * moveBefore() keeps web pages (iframes) loaded. Browsers without it load them
 * again. The scroll positions are always put back by hand, because the two
 * places have a different zoom, and that changes them.
 */
export function moveKeepingState(element: Element, parent: MovableParent) {
  const scrolled = [...element.querySelectorAll("*")]
    .filter((child) => child.scrollTop > 0 || child.scrollLeft > 0)
    .map((child) => [child, child.scrollLeft, child.scrollTop] as const);

  if (parent.moveBefore && element.isConnected && parent.isConnected) {
    parent.moveBefore(element, null);
  } else {
    parent.append(element);
  }

  scrolled.forEach(([child, left, top]) => child.scrollTo(left, top));
}
