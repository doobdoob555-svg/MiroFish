'use client';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  LayoutDashboard, Plus, FolderOpen, History,
  CreditCard, Settings, Palette, BookTemplate,
  Zap, ChevronRight, LogOut,
} from 'lucide-react';
import { clsx } from 'clsx';

const navItems = [
  { href: '/dashboard', label: 'Обзор', icon: LayoutDashboard },
  { href: '/dashboard/generator', label: 'Создать карточку', icon: Plus, accent: true },
  { href: '/dashboard/projects', label: 'Мои проекты', icon: FolderOpen },
  { href: '/dashboard/history', label: 'История', icon: History },
  { href: '/dashboard/templates', label: 'Шаблоны', icon: BookTemplate },
];

const bottomItems = [
  { href: '/dashboard/billing', label: 'Тариф и баланс', icon: CreditCard },
  { href: '/dashboard/brand', label: 'Бренд-настройки', icon: Palette },
  { href: '/dashboard/settings', label: 'Настройки', icon: Settings },
];

export function Sidebar() {
  const pathname = usePathname();

  return (
    <aside className="fixed left-0 top-0 h-full w-60 flex flex-col border-r border-[#1E1E2D] bg-[#09090F] z-40">
      {/* Logo */}
      <div className="px-5 py-5 border-b border-[#1E1E2D]">
        <Link href="/" className="flex items-center gap-2.5 group">
          <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-violet-600 to-violet-800 flex items-center justify-center shadow-lg shadow-violet-500/20">
            <Zap className="w-4 h-4 text-white" strokeWidth={2.5} />
          </div>
          <span className="text-base font-semibold tracking-tight">
            Card<span className="gradient-text">AI</span>
          </span>
        </Link>
      </div>

      {/* Main nav */}
      <nav className="flex-1 px-3 py-4 space-y-0.5 overflow-y-auto scrollbar-thin">
        {navItems.map((item) => {
          const Icon = item.icon;
          const active = pathname === item.href;

          if (item.accent) {
            return (
              <Link
                key={item.href}
                href={item.href}
                className="flex items-center gap-2.5 px-3 py-2.5 rounded-xl text-sm font-medium btn-primary text-white mb-2 mt-1"
              >
                <Icon className="w-4 h-4 flex-shrink-0" />
                {item.label}
              </Link>
            );
          }

          return (
            <Link
              key={item.href}
              href={item.href}
              className={clsx(
                'flex items-center gap-2.5 px-3 py-2 rounded-xl text-sm transition-all duration-150',
                active
                  ? 'bg-violet-500/10 text-violet-300 border border-violet-500/15'
                  : 'text-[#8080A8] hover:text-[#C0C0E0] hover:bg-white/[0.04]'
              )}
            >
              <Icon className="w-4 h-4 flex-shrink-0" />
              {item.label}
              {active && <ChevronRight className="w-3 h-3 ml-auto" />}
            </Link>
          );
        })}
      </nav>

      {/* Token balance */}
      <div className="px-3 pb-3">
        <div className="bg-[#0E0E1A] border border-[#1E1E2D] rounded-xl p-3">
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs text-[#6060A0]">Токены</span>
            <span className="text-xs font-semibold text-violet-400">Pro</span>
          </div>
          <div className="text-sm font-semibold text-white mb-1">178 / 300</div>
          <div className="h-1.5 bg-[#1A1A2A] rounded-full overflow-hidden">
            <div className="h-full w-[59%] bg-gradient-to-r from-violet-600 to-indigo-500 rounded-full" />
          </div>
        </div>
      </div>

      {/* Bottom nav */}
      <div className="px-3 pb-4 border-t border-[#1E1E2D] pt-3 space-y-0.5">
        {bottomItems.map((item) => {
          const Icon = item.icon;
          const active = pathname === item.href;

          return (
            <Link
              key={item.href}
              href={item.href}
              className={clsx(
                'flex items-center gap-2.5 px-3 py-2 rounded-xl text-sm transition-all duration-150',
                active
                  ? 'bg-violet-500/10 text-violet-300 border border-violet-500/15'
                  : 'text-[#6060A0] hover:text-[#C0C0E0] hover:bg-white/[0.04]'
              )}
            >
              <Icon className="w-4 h-4 flex-shrink-0" />
              {item.label}
            </Link>
          );
        })}

        {/* User */}
        <div className="flex items-center gap-2.5 px-3 py-2 mt-1">
          <div className="w-7 h-7 rounded-full bg-gradient-to-br from-violet-600 to-indigo-700 flex items-center justify-center text-xs font-bold text-white flex-shrink-0">
            АМ
          </div>
          <div className="flex-1 min-w-0">
            <div className="text-xs font-medium text-[#C0C0E0] truncate">Александра М.</div>
            <div className="text-[10px] text-[#505070] truncate">alex@example.ru</div>
          </div>
          <button className="text-[#404060] hover:text-[#8080A0] transition-colors">
            <LogOut className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </aside>
  );
}
