"use client";

import { useEffect, useState } from "react";

type Props = {
  big?: boolean;
};

export function Clock({ big = false }: Props) {
  const [now, setNow] = useState(() => new Date());

  useEffect(() => {
    const id = setInterval(() => setNow(new Date()), 10_000);

    return () => clearInterval(id);
  }, []);

  const time = now.toLocaleTimeString([], {
    hour: "numeric",
    minute: "2-digit",
  });

  if (big) {
    const date = now.toLocaleDateString([], {
      weekday: "long",
      month: "long",
      day: "numeric",
    });

    return (
      <div className="text-right text-white">
        <div className="text-[120px] leading-none font-light tracking-tight">
          {time}
        </div>
        <div className="mt-3 text-2xl text-white/80">{date}</div>
      </div>
    );
  }

  return (
    <div className="text-right text-sm leading-tight">
      <div>{time}</div>
      <div className="text-white/70">{now.toLocaleDateString()}</div>
    </div>
  );
}
