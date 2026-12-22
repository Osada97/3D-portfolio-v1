import { getApp } from "../../os/apps";
import { AppIcon } from "../../ui/AppIcon";
import { PenIcon, SearchIcon } from "../../ui/icons";
import { TitleBar } from "../../window/TitleBar";
import { useWindow } from "../../window/WindowContext";
import { Avatar } from "./PostParts";

type Props = { search: string; onSearch: (text: string) => void };

export function OreadHeader({ search, onSearch }: Props) {
  const { inFocusMode } = useWindow();

  return (
    <TitleBar className="h-15 items-center gap-3.5 border-b border-ink-200 bg-window pl-6">
      <AppIcon src={getApp("oread").icon} size={32} />
      <span className="font-serif text-wordmark font-bold">Oread</span>

      <label className="field ml-4 flex h-9.5 w-65 min-w-32 shrink items-center gap-2 rounded-full bg-subtle px-3.5 text-ui text-ink-600">
        <SearchIcon size={15} />
        <input
          value={search}
          onChange={(event) => onSearch(event.target.value)}
          placeholder="Search Oread"
          aria-label="Search Oread"
          autoComplete="off"
          className="min-w-0 flex-1 bg-transparent text-ink-900 placeholder:text-ink-600"
        />
      </label>

      <div className="min-w-4 flex-1" />

      <button
        disabled
        className="flex h-9.5 shrink-0 items-center gap-2 px-3.5 text-ui text-ink-600"
      >
        <PenIcon />
        Write
        <span className="rounded-full bg-subtle px-2 py-0.5 text-caption">
          Coming soon
        </span>
      </button>
      <Avatar className="size-8.5 text-ui" />
      {/* The line between the header and the window buttons. */}
      {!inFocusMode && <div className="ml-1.5 h-7 w-px bg-ink-200" />}
    </TitleBar>
  );
}
