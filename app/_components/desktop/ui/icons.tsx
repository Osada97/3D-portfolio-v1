import type { ReactNode } from "react";

type IconProps = { size?: number };

function LineIcon({
  size = 18,
  strokeWidth = 2,
  children,
}: IconProps & { strokeWidth?: number; children: ReactNode }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
      className="shrink-0"
      aria-hidden="true"
    >
      {children}
    </svg>
  );
}

/** Thin 10px glyphs used by the window buttons. */
function ControlIcon({ children }: { children: ReactNode }) {
  return (
    <svg
      width={10}
      height={10}
      viewBox="0 0 10 10"
      fill="none"
      stroke="currentColor"
      // Do not cut off the outline when the desktop is scaled down.
      overflow="visible"
      aria-hidden="true"
    >
      {children}
    </svg>
  );
}

export const MinimiseIcon = () => (
  <ControlIcon>
    <path d="M0 5h10" />
  </ControlIcon>
);

export const MaximiseIcon = () => (
  <ControlIcon>
    <rect x="0.5" y="0.5" width="9" height="9" rx="2" />
  </ControlIcon>
);

export const RestoreIcon = () => (
  <ControlIcon>
    <rect x="0.5" y="2.5" width="7" height="7" rx="1.5" />
    <path d="M3 .5h5A1.5 1.5 0 0 1 9.5 2v5" />
  </ControlIcon>
);

export const CloseIcon = () => (
  <ControlIcon>
    <path d="M0 0l10 10M10 0L0 10" strokeWidth={1.3} />
  </ControlIcon>
);

export const FocusIcon = () => (
  <ControlIcon>
    <path d="M6 .5h3.5V4M9.5.5l-4 4M4 9.5H.5V6M.5 9.5l4-4" />
  </ControlIcon>
);

export const SearchIcon = (props: IconProps) => (
  <LineIcon {...props}>
    <circle cx="11" cy="11" r="7" />
    <path d="M20 20l-4-4" />
  </LineIcon>
);

export const PowerIcon = (props: IconProps) => (
  <LineIcon {...props}>
    <path d="M12 3v8M6.3 7.3a8 8 0 1 0 11.4 0" />
  </LineIcon>
);

export const WifiIcon = (props: IconProps) => (
  <LineIcon {...props}>
    <path d="M2 9a15 15 0 0 1 20 0M5.5 12.5a10 10 0 0 1 13 0M9 16a5 5 0 0 1 6 0" />
    <circle cx="12" cy="19.5" r="0.8" />
  </LineIcon>
);

export const VolumeIcon = (props: IconProps) => (
  <LineIcon {...props}>
    <path d="M4 9v6h4l5 4V5L8 9H4zM17 9a4 4 0 0 1 0 6" />
  </LineIcon>
);

export const BatteryIcon = () => (
  <svg
    width={22}
    height={16}
    viewBox="0 0 28 16"
    fill="none"
    stroke="currentColor"
    strokeWidth={1.6}
    aria-hidden="true"
  >
    <rect x="1" y="2" width="22" height="12" rx="3" />
    <rect
      x="4"
      y="5"
      width="14"
      height="6"
      rx="1"
      fill="currentColor"
      stroke="none"
    />
    <path d="M26 6v4" />
  </svg>
);

export const ChevronLeftIcon = (props: IconProps) => (
  <LineIcon {...props}>
    <path d="M15 18l-6-6 6-6" />
  </LineIcon>
);

export const ChevronRightIcon = (props: IconProps) => (
  <LineIcon {...props}>
    <path d="M9 18l6-6-6-6" />
  </LineIcon>
);

export const ReloadIcon = (props: IconProps) => (
  <LineIcon {...props}>
    <path d="M20 11a8 8 0 1 0-2.3 5.7M20 4v7h-7" />
  </LineIcon>
);

export const OpenOutsideIcon = (props: IconProps) => (
  <LineIcon {...props}>
    <path d="M14 4h6v6M20 4l-9 9M18 14v5a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h5" />
  </LineIcon>
);

export const LockIcon = (props: IconProps) => (
  <LineIcon {...props}>
    <rect x="5" y="11" width="14" height="10" rx="2" />
    <path d="M8 11V8a4 4 0 0 1 8 0v3" />
  </LineIcon>
);

export const PenIcon = (props: IconProps) => (
  <LineIcon {...props} strokeWidth={1.8}>
    <path d="M4 20h4L19 9l-4-4L4 16v4z" />
  </LineIcon>
);

export const PlusIcon = (props: IconProps) => (
  <LineIcon {...props}>
    <path d="M12 3v18M3 12h18" />
  </LineIcon>
);
