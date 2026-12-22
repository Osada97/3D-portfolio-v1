import { PROFILE } from "../../profile";

/** Oldest post first. The list starts again when it runs out. */
const GRADIENTS = [
  "from-sky-100 to-sky-300",
  "from-sky-400 to-sky-600",
  "from-sky-700 to-sky-900",
];

/** The gradient that stands in for a cover image. */
export function Thumbnail({
  index,
  className,
}: {
  index: number;
  className: string;
}) {
  return (
    <span
      aria-hidden="true"
      className={`block shrink-0 bg-linear-135/srgb ${GRADIENTS[index % GRADIENTS.length]} ${className}`}
    />
  );
}

export function Avatar({ className }: { className: string }) {
  return (
    <span
      aria-hidden="true"
      className={`flex shrink-0 items-center justify-center rounded-full bg-sky-600 font-semibold text-window ${className}`}
    >
      {PROFILE.initial}
    </span>
  );
}

export function DraftBadge() {
  return (
    <span className="rounded-full border border-accent px-2 py-px text-caption font-semibold text-accent">
      Draft
    </span>
  );
}
