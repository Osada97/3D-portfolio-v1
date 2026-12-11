import Image from "next/image";

type Props = { label: string; icon: string; onOpen: () => void };

export function DesktopIcon({ label, icon, onOpen }: Props) {
  return (
    <button
      onDoubleClick={onOpen}
      className="flex w-28 flex-col items-center gap-2 rounded-2xl p-3 text-white outline-none hover:bg-white/10 focus:bg-white/15"
    >
      <Image src={icon} alt="" width={64} height={64} draggable={false} />
      <span className="text-sm font-medium drop-shadow">{label}</span>
    </button>
  );
}
