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

export const SearchIcon = (props: IconProps) => (
  <LineIcon {...props}>
    <circle cx="11" cy="11" r="7" />
    <path d="M20 20l-4-4" />
  </LineIcon>
);
