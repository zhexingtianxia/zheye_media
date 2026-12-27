import React from 'react';

export const Logo = ({ showText = true }: { className?: string; showText?: boolean }) => {
  return (
    <div className="inline-flex select-none items-center gap-2.5">
      <div className="relative flex items-center gap-2">
        <span className="font-serif text-2xl font-black tracking-widest text-[#1a1a1a] dark:text-zinc-50 sm:text-3xl">
          喆也传媒
        </span>
        <span className="inline-flex h-6 w-6 -rotate-2 items-center justify-center rounded-[3px] border-2 border-[#c82e29] font-serif text-[10px] font-bold leading-none text-[#c82e29] dark:border-[#dc3a35] dark:text-[#dc3a35]">
          喆也
        </span>
      </div>
      {showText && (
        <div className="hidden flex-col justify-center border-l border-gray-300 pl-3 dark:border-zinc-700 sm:flex">
          <span className="text-[10px] font-bold uppercase leading-tight tracking-[0.26em] text-gray-400 dark:text-zinc-500">
            Zheye
          </span>
          <span className="text-[10px] font-bold uppercase leading-tight tracking-[0.26em] text-gray-400 dark:text-zinc-500">
            Media
          </span>
        </div>
      )}
    </div>
  );
};
