import Link from "next/link";
import { FEED_URL } from "../../_components/desktop/apps/oread/routes";

export default function StoryNotFound() {
  return (
    <div className="flex h-full flex-col items-center justify-center gap-4 p-6 text-center">
      <h1 className="font-serif text-name font-bold">Story not found</h1>
      <p className="text-lead text-ink-600">
        It may have been moved or renamed.
      </p>
      <Link
        href={FEED_URL}
        className="rounded-full bg-accent px-5 py-2.5 text-ui font-semibold text-window"
      >
        All stories
      </Link>
    </div>
  );
}
