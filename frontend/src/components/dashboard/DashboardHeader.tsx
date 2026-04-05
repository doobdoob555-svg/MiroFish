'use client';
import { Bell, Search } from 'lucide-react';

interface Props {
  title: string;
  subtitle?: string;
}

export function DashboardHeader({ title, subtitle }: Props) {
  return (
    <header className="flex items-center justify-between h-14 px-6 border-b border-[#1E1E2D] bg-[#09090F]/80 backdrop-blur-xl sticky top-0 z-30">
      <div>
        <h1 className="text-base font-semibold text-white">{title}</h1>
        {subtitle && <p className="text-xs text-[#6060A0]">{subtitle}</p>}
      </div>

      <div className="flex items-center gap-2">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-[#5050780] text-[#505078]" />
          <input
            type="search"
            placeholder="Поиск..."
            className="bg-[#0E0E1A] border border-[#1E1E2D] rounded-xl pl-9 pr-4 py-2 text-xs text-[#9090B0] placeholder:text-[#404060] focus:outline-none focus:border-violet-500/40 w-48 transition-all"
          />
        </div>
        <button className="relative w-9 h-9 rounded-xl bg-[#0E0E1A] border border-[#1E1E2D] flex items-center justify-center text-[#6060A0] hover:text-white hover:border-violet-500/30 transition-all">
          <Bell className="w-4 h-4" />
          <div className="absolute top-1.5 right-1.5 w-2 h-2 rounded-full bg-violet-500" />
        </button>
      </div>
    </header>
  );
}
