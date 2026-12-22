import { AppIcon } from "./ui/AppIcon";

type Props = { label: string; icon: string; onOpen: (from: Element) => void };

/** One click selects the icon (it takes focus), a double click opens the app. */
export function DesktopIcon({ label, icon, onOpen }: Props) {
  return (
    <button
      aria-label={`Open ${label}`}
      onDoubleClick={(event) => onOpen(event.currentTarget)}
      // A click without a mouse (Enter, Space, a screen reader) has detail 0.
      onClick={(event) => {
        if (event.detail === 0) onOpen(event.currentTarget);
      }}
      className="pressable flex w-24 flex-col items-center gap-2 rounded-button px-1 py-2.5 focus:bg-sky-100/15"
    >
      <AppIcon src={icon} size={60} />
      <span className="text-ui font-medium text-shadow-icon">{label}</span>
    </button>
  );
}
