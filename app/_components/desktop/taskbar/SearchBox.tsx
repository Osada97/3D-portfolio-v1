"use client";

import { useOsActions, useOsState } from "../os/OsProvider";
import { useLauncher } from "../start/useLauncher";
import { SearchIcon } from "../ui/icons";
import { popoverTrigger } from "../ui/Popover";

/** Searches apps and posts. The results are shown in the Start menu. */
export function SearchBox() {
  const { query } = useOsState();
  const { search } = useOsActions();
  const { results } = useLauncher(query);

  return (
    <label
      {...popoverTrigger("start")}
      className="field mx-1 flex h-10 w-55 items-center gap-2 rounded-button bg-sky-100/8 px-3.5 text-ui text-sky-100"
    >
      <SearchIcon size={15} />
      <input
        value={query}
        onChange={(event) => search(event.target.value)}
        onClick={() => search(query)}
        onKeyDown={(event) => {
          if (event.key === "Enter") results[0]?.launch(event.currentTarget);
        }}
        placeholder="Search"
        aria-label="Search apps and posts"
        autoComplete="off"
        className="min-w-0 flex-1 bg-transparent text-text placeholder:text-sky-100/70"
      />
    </label>
  );
}
