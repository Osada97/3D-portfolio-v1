export const Desktop = () => {
  return (
    <div className="relative h-270 w-[1920px] overflow-hidden bg-linear-to-br from-sky-700 via-indigo-800 to-slate-900 text-white select-none">
      {/* Icons and window will go here later */}

      {/* taskbar */}
      <div className="absolute inset-x-0 bottom-0 flex h-14 items-center justify-center gap-2 bg-black/40 backdrop-blur-md">
        <button className="h-10 w-10 rounded-md bg-white/10 hover:bg-white/20">
          ⊞
        </button>
      </div>
    </div>
  );
};
