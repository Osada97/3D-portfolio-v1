"use client";

import { useRouter } from "next/navigation";
import { useEffect } from "react";
import { Thumbnail } from "../apps/oread/PostParts";
import { usePosts } from "../apps/oread/PostsContext";
import { getPostUrl } from "../apps/oread/routes";
import { useOsState } from "../os/OsProvider";
import { useNow } from "../os/useNow";
import { PROFILE } from "../profile";
import { AppIcon } from "../ui/AppIcon";
import { PowerIcon } from "../ui/icons";
import { Popover } from "../ui/Popover";
import { useLauncher, type LaunchItem } from "./useLauncher";

function getGreeting(hour: number) {
  if (hour < 12) return "Good morning";
  if (hour < 18) return "Good afternoon";
  return "Good evening";
}

export function StartMenu() {
  const { popover } = useOsState();
  return popover === "start" ? <StartPanel /> : null;
}

function StartPanel() {
  const { query } = useOsState();
  const { pinned, latest, results, searching } = useLauncher(query);
  const now = useNow();
  const posts = usePosts();
  const router = useRouter();

  // Load the posts while the menu is open, so a click shows one at once.
  useEffect(() => {
    posts.forEach(({ slug }) =>
      router.prefetch(getPostUrl(slug), { kind: "full" }),
    );
  }, [posts, router]);

  return (
    <Popover
      id="start"
      label="Start menu"
      className="left-1/2 w-160 -translate-x-1/2 gap-6 p-8"
    >
      <div>
        <div className="text-ui text-text-muted">
          {getGreeting(now.getHours())}
        </div>
        <div className="font-display text-name font-semibold">
          {PROFILE.name}
        </div>
      </div>

      {searching ? (
        <LaunchList
          title="Results"
          items={results}
          emptyText={`Nothing found for “${query.trim()}”.`}
        />
      ) : (
        <>
          <PinnedApps items={pinned} />
          <LaunchList title="Latest on Oread" items={latest} />
        </>
      )}

      <div className="flex items-center justify-between border-t border-glass-border pt-4 text-caption text-text-muted">
        <span>OZORA 1.0</span>
        <PowerIcon />
      </div>
    </Popover>
  );
}

function LaunchArt({ art, size }: { art: LaunchItem["art"]; size: number }) {
  if ("icon" in art) return <AppIcon src={art.icon} size={size} />;
  return <Thumbnail index={art.thumbnail} className="size-9 rounded-small" />;
}

function PinnedApps({ items }: { items: LaunchItem[] }) {
  return (
    <div className="grid grid-cols-4 gap-2.5">
      {items.map((item) => (
        <button
          key={item.id}
          onClick={(event) => item.launch(event.currentTarget)}
          className="pressable flex h-26 flex-col items-center justify-center gap-2.5 rounded-pill bg-sky-100/6 text-label font-medium"
        >
          <LaunchArt art={item.art} size={44} />
          {item.label}
        </button>
      ))}
    </div>
  );
}

type LaunchListProps = {
  title: string;
  items: LaunchItem[];
  emptyText?: string;
};

function LaunchList({ title, items, emptyText }: LaunchListProps) {
  return (
    <div className="flex flex-col gap-1">
      <h2 className="mb-1.5 text-ui font-semibold">{title}</h2>
      {items.length === 0 && (
        <p role="status" className="py-2.5 text-ui text-text-muted">
          {emptyText}
        </p>
      )}
      {items.map((item) => (
        <button
          key={item.id}
          onClick={(event) => item.launch(event.currentTarget)}
          className="pressable flex items-center gap-3 rounded-button px-3 py-2.5 text-left"
        >
          <LaunchArt art={item.art} size={36} />
          <span className="flex-1 text-ui font-medium">{item.label}</span>
          <span className="text-caption text-text-muted">{item.detail}</span>
        </button>
      ))}
    </div>
  );
}
