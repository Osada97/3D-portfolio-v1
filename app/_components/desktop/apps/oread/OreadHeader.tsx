"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { getApp } from "../../os/apps";
import { AppIcon } from "../../ui/AppIcon";
import { PenIcon, SearchIcon } from "../../ui/icons";
import { useFilter } from "./FilterContext";
import { Avatar } from "./PostParts";
import { FEED_URL } from "./routes";
import { ALL_TOPICS } from "./topics";

/** The left part of the top bar: name, search, Write and avatar. */
export function OreadHeader() {
  const router = useRouter();
  const { search, setSearch, setTopic } = useFilter();

  // Searching looks through every story, from any page.
  const handleSearch = (text: string) => {
    setSearch(text);
    setTopic(ALL_TOPICS);
    if (window.location.pathname !== FEED_URL) router.push(FEED_URL);
  };

  return (
    <div className="flex min-w-0 flex-1 items-center gap-3.5 pl-4 sm:pl-6">
      <Link
        href={FEED_URL}
        className="flex shrink-0 items-center gap-3.5 rounded-small"
      >
        <AppIcon src={getApp("oread").icon} size={32} />
        <span className="font-serif text-wordmark font-bold">Oread</span>
      </Link>

      <label className="field flex h-9.5 w-65 min-w-0 shrink items-center gap-2 rounded-full bg-subtle px-3.5 text-ui text-ink-600 sm:ml-4">
        <SearchIcon size={15} />
        <input
          value={search}
          onChange={(event) => handleSearch(event.target.value)}
          placeholder="Search Oread"
          aria-label="Search Oread"
          autoComplete="off"
          className="min-w-0 flex-1 bg-transparent text-ink-900 placeholder:text-ink-600"
        />
      </label>

      <div className="flex-1" />

      <button
        disabled
        className="hidden h-9.5 shrink-0 items-center gap-2 px-3.5 text-ui text-ink-600 md:flex"
      >
        <PenIcon />
        Write
        <span className="rounded-full bg-subtle px-2 py-0.5 text-caption">
          Coming soon
        </span>
      </button>
      <Avatar className="hidden size-8.5 text-ui sm:flex" />
      <div className="mr-1 ml-1.5 h-7 w-px shrink-0 bg-ink-200" />
    </div>
  );
}
