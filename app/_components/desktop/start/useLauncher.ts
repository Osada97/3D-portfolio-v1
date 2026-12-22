"use client";

import { usePosts } from "../apps/oread/PostsContext";
import { getPostUrl } from "../apps/oread/routes";
import { matchesText } from "../apps/oread/topics";
import { APPS, SYSTEM_ICONS } from "../os/apps";
import { useOsActions } from "../os/OsProvider";

/** Something the Start menu can open. */
export type LaunchItem = {
  id: string;
  label: string;
  /** An icon for apps, or a cover gradient for posts. */
  art: { icon: string } | { thumbnail: number };
  detail?: string;
  /** `from` is the element that was used, so a site can grow out of it. */
  launch: (from: Element) => void;
};

const LATEST_COUNT = 3;

/** Everything the Start menu shows, and what the search box finds. */
export function useLauncher(query: string) {
  const posts = usePosts();
  const { openApp, togglePopover } = useOsActions();

  const pinned: LaunchItem[] = [
    ...APPS.map(({ id, label, icon }) => ({
      id,
      label,
      art: { icon },
      launch: (from: Element) => openApp(id, { from }),
    })),
    {
      id: "weather",
      label: "Weather",
      art: { icon: SYSTEM_ICONS.weather },
      launch: () => togglePopover("weather"),
    },
  ];

  const toItem = (post: (typeof posts)[number]): LaunchItem => ({
    id: `post:${post.slug}`,
    label: post.title,
    art: { thumbnail: post.thumbnail },
    detail: post.readTime,
    launch: (from) => openApp("oread", { from, url: getPostUrl(post.slug) }),
  });

  const text = query.trim().toLowerCase();
  const results = text
    ? [
        ...pinned.filter((item) => item.label.toLowerCase().includes(text)),
        ...posts.filter((post) => matchesText(post, text)).map(toItem),
      ]
    : [];

  return {
    pinned,
    latest: posts.slice(0, LATEST_COUNT).map(toItem),
    results,
    searching: text !== "",
  };
}
