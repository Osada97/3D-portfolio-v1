import Image from "next/image";

type Props = { src: string; size: number };

/** An app icon. It is decorative: the button around it carries the name. */
export function AppIcon({ src, size }: Props) {
  return (
    <Image
      src={src}
      alt=""
      width={size}
      height={size}
      loading="eager"
      draggable={false}
      className="shrink-0"
    />
  );
}
