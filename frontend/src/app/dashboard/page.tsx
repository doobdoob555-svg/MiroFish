import Link from 'next/link';
import { DashboardHeader } from '@/components/dashboard/DashboardHeader';
import {
  TrendingUp, Zap, FolderOpen, Image as ImageIcon,
  ArrowRight, Plus, Clock, Star,
} from 'lucide-react';

const stats = [
  { label: 'Создано карточек', value: '248', delta: '+12 за неделю', icon: ImageIcon, color: 'violet' },
  { label: 'Токенов осталось', value: '178', delta: '122 использовано', icon: Zap, color: 'amber' },
  { label: 'Проектов', value: '14', delta: '3 активных', icon: FolderOpen, color: 'blue' },
  { label: 'Средний CTR', value: '2.8%', delta: '+0.4% за месяц', icon: TrendingUp, color: 'emerald' },
];

const iconColorMap: Record<string, string> = {
  violet: 'bg-violet-500/10 text-violet-400',
  amber: 'bg-amber-500/10 text-amber-400',
  blue: 'bg-blue-500/10 text-blue-400',
  emerald: 'bg-emerald-500/10 text-emerald-400',
};

const recentCards = [
  { name: 'Умные наушники Sony', style: 'Tech', platform: 'WB', date: '2 часа назад', status: 'ready' },
  { name: 'Сыворотка для лица Lumia', style: 'Clean', platform: 'Ozon', date: '5 часов назад', status: 'ready' },
  { name: 'Протеин шоколадный 2кг', style: 'Aggressive', platform: 'WB', date: 'Вчера', status: 'ready' },
  { name: 'Золотые серёжки 585', style: 'Luxury', platform: 'Ozon', date: '2 дня назад', status: 'ready' },
  { name: 'Зимняя куртка мужская', style: 'Премиум', platform: 'WB', date: '3 дня назад', status: 'ready' },
];

const styleGradients: Record<string, string> = {
  Tech: 'from-blue-900 to-cyan-800',
  Clean: 'from-rose-200 to-pink-300',
  Aggressive: 'from-orange-600 to-red-600',
  Luxury: 'from-stone-900 to-amber-900',
  Премиум: 'from-violet-900 to-indigo-700',
};

export default function DashboardPage() {
  return (
    <>
      <DashboardHeader title="Дашборд" subtitle="Добро пожаловать обратно, Александра!" />

      <div className="flex-1 overflow-y-auto p-6 space-y-6 scrollbar-thin">
        {/* Stats */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {stats.map((stat) => {
            const Icon = stat.icon;
            return (
              <div key={stat.label} className="card-glass card-glow rounded-2xl border border-[#1E1E2D] p-5">
                <div className="flex items-center justify-between mb-3">
                  <div className={`w-9 h-9 rounded-xl flex items-center justify-center ${iconColorMap[stat.color]}`}>
                    <Icon className="w-4.5 h-4.5 w-[18px] h-[18px]" />
                  </div>
                </div>
                <div className="text-2xl font-bold text-white mb-0.5">{stat.value}</div>
                <div className="text-xs text-[#5050780] text-[#505078] mb-1">{stat.label}</div>
                <div className="text-xs text-[#6868A0]">{stat.delta}</div>
              </div>
            );
          })}
        </div>

        {/* Quick actions */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <Link
            href="/dashboard/generator"
            className="card-glass card-glow-hover rounded-2xl border border-violet-500/20 p-5 bg-gradient-to-br from-violet-600/10 to-transparent group transition-all duration-300"
          >
            <div className="w-10 h-10 rounded-xl bg-violet-500/15 flex items-center justify-center mb-3 group-hover:bg-violet-500/25 transition-colors">
              <Plus className="w-5 h-5 text-violet-400" />
            </div>
            <h3 className="text-sm font-semibold text-white mb-1">Новая карточка</h3>
            <p className="text-xs text-[#7070A0]">Создать с нуля или из шаблона</p>
          </Link>

          <Link
            href="/dashboard/projects"
            className="card-glass card-glow-hover rounded-2xl border border-[#1E1E2D] p-5 group transition-all duration-300"
          >
            <div className="w-10 h-10 rounded-xl bg-blue-500/10 flex items-center justify-center mb-3 group-hover:bg-blue-500/20 transition-colors">
              <FolderOpen className="w-5 h-5 text-blue-400" />
            </div>
            <h3 className="text-sm font-semibold text-white mb-1">Мои проекты</h3>
            <p className="text-xs text-[#7070A0]">14 проектов · 248 карточек</p>
          </Link>

          <Link
            href="/dashboard/templates"
            className="card-glass card-glow-hover rounded-2xl border border-[#1E1E2D] p-5 group transition-all duration-300"
          >
            <div className="w-10 h-10 rounded-xl bg-amber-500/10 flex items-center justify-center mb-3 group-hover:bg-amber-500/20 transition-colors">
              <Star className="w-5 h-5 text-amber-400" />
            </div>
            <h3 className="text-sm font-semibold text-white mb-1">Шаблоны</h3>
            <p className="text-xs text-[#7070A0]">8 сохранённых шаблонов</p>
          </Link>
        </div>

        {/* Recent generations */}
        <div className="card-glass rounded-2xl border border-[#1E1E2D]">
          <div className="flex items-center justify-between px-5 py-4 border-b border-[#1E1E2D]">
            <div className="flex items-center gap-2">
              <Clock className="w-4 h-4 text-[#6060A0]" />
              <span className="text-sm font-medium">Последние генерации</span>
            </div>
            <Link href="/dashboard/history" className="text-xs text-violet-400 hover:text-violet-300 flex items-center gap-1">
              Все <ArrowRight className="w-3 h-3" />
            </Link>
          </div>

          <div className="divide-y divide-[#1E1E2D]">
            {recentCards.map((card, i) => (
              <div key={i} className="flex items-center gap-4 px-5 py-3.5 hover:bg-white/[0.02] transition-colors">
                <div className={`w-10 h-10 rounded-xl bg-gradient-to-br ${styleGradients[card.style] || 'from-violet-900 to-indigo-700'} flex-shrink-0`} />
                <div className="flex-1 min-w-0">
                  <div className="text-sm font-medium text-[#D0D0E8] truncate">{card.name}</div>
                  <div className="text-xs text-[#5050780] text-[#505078]">{card.style} · {card.platform}</div>
                </div>
                <div className="text-right flex-shrink-0">
                  <div className="text-xs text-[#404060]">{card.date}</div>
                  <div className="text-xs text-emerald-400 mt-0.5">Готово</div>
                </div>
                <button className="w-8 h-8 rounded-lg border border-[#1E1E2D] flex items-center justify-center text-[#5050780] text-[#505078] hover:text-white hover:border-violet-500/30 transition-all text-xs">
                  ↓
                </button>
              </div>
            ))}
          </div>
        </div>
      </div>
    </>
  );
}
