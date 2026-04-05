'use client';
import { DashboardHeader } from '@/components/dashboard/DashboardHeader';
import { Download, RefreshCw, Trash2, Filter } from 'lucide-react';

const historyItems = [
  { id: 1, name: 'Умные наушники Sony WH-1000XM5', style: 'Tech', platform: 'WB', slides: 8, date: '5 апр 2025, 14:32', gradient: 'from-blue-900 to-cyan-800', tokens: 1 },
  { id: 2, name: 'Сыворотка для лица Lumia', style: 'Clean', platform: 'Ozon', slides: 6, date: '5 апр 2025, 10:15', gradient: 'from-rose-200 to-pink-300', tokens: 1 },
  { id: 3, name: 'Протеин шоколадный 2кг', style: 'Aggressive', platform: 'WB', slides: 8, date: '4 апр 2025, 22:44', gradient: 'from-orange-600 to-red-600', tokens: 1 },
  { id: 4, name: 'Золотые серёжки 585 с бриллиантами', style: 'Luxury', platform: 'Ozon', slides: 6, date: '4 апр 2025, 18:10', gradient: 'from-stone-900 to-amber-900', tokens: 1 },
  { id: 5, name: 'Куртка зимняя мужская', style: 'Премиум', platform: 'WB', slides: 10, date: '3 апр 2025, 11:23', gradient: 'from-violet-900 to-indigo-700', tokens: 1 },
  { id: 6, name: 'Диффузор увлажнитель воздуха', style: 'Минимализм', platform: 'Ozon', slides: 6, date: '2 апр 2025, 09:55', gradient: 'from-slate-600 to-slate-500', tokens: 1 },
  { id: 7, name: 'Беспроводная зарядка 65W', style: 'Tech', platform: 'WB', slides: 8, date: '1 апр 2025, 21:30', gradient: 'from-blue-900 to-cyan-800', tokens: 1 },
  { id: 8, name: 'Крем для рук с гиалуроном', style: 'Clean', platform: 'Ozon', slides: 6, date: '31 мар 2025, 16:48', gradient: 'from-rose-200 to-pink-300', tokens: 1 },
];

export default function HistoryPage() {
  return (
    <>
      <DashboardHeader title="История генераций" subtitle={`${historyItems.length} генераций · использовано 122 токена`} />

      <div className="flex-1 overflow-y-auto p-6 scrollbar-thin">
        {/* Filters */}
        <div className="flex items-center gap-2 mb-5">
          <button className="btn-ghost flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs text-[#C0C0E0]">
            <Filter className="w-3.5 h-3.5" /> Фильтр
          </button>
          {['Все', 'WB', 'Ozon', 'Instagram', 'Эта неделя', 'Этот месяц'].map((f) => (
            <button
              key={f}
              className={`px-3 py-1.5 rounded-lg text-xs transition-all ${
                f === 'Все'
                  ? 'bg-violet-500/10 text-violet-400 border border-violet-500/20'
                  : 'text-[#6060A0] hover:text-[#C0C0E0] hover:bg-white/[0.04]'
              }`}
            >
              {f}
            </button>
          ))}
        </div>

        {/* Table */}
        <div className="card-glass rounded-2xl border border-[#1E1E2D] overflow-hidden">
          <div className="grid grid-cols-[auto_1fr_auto_auto_auto_auto] items-center gap-4 px-5 py-3 border-b border-[#1E1E2D] text-xs font-semibold text-[#6060A0] uppercase tracking-wider">
            <span>Превью</span>
            <span>Название</span>
            <span>Слайды</span>
            <span>Токены</span>
            <span>Дата</span>
            <span>Действия</span>
          </div>

          <div className="divide-y divide-[#1E1E2D]">
            {historyItems.map((item) => (
              <div key={item.id} className="grid grid-cols-[auto_1fr_auto_auto_auto_auto] items-center gap-4 px-5 py-3.5 hover:bg-white/[0.02] transition-colors">
                <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${item.gradient} flex-shrink-0`} />

                <div className="min-w-0">
                  <div className="text-sm font-medium text-[#D0D0E8] truncate">{item.name}</div>
                  <div className="flex items-center gap-2 mt-0.5">
                    <span className="text-xs text-[#5050780] text-[#505078]">{item.style}</span>
                    <span className="text-[#2A2A40]">·</span>
                    <span className="text-xs text-[#505078]">{item.platform}</span>
                  </div>
                </div>

                <span className="text-sm text-[#9090B0] flex-shrink-0">{item.slides}</span>
                <span className="text-sm text-amber-400 flex-shrink-0">{item.tokens}</span>
                <span className="text-xs text-[#5050780] text-[#505078] flex-shrink-0 whitespace-nowrap">{item.date}</span>

                <div className="flex items-center gap-1.5 flex-shrink-0">
                  <button className="w-7 h-7 rounded-lg border border-[#1E1E2D] flex items-center justify-center text-[#505078] hover:text-white hover:border-violet-500/30 transition-all" title="Скачать">
                    <Download className="w-3.5 h-3.5" />
                  </button>
                  <button className="w-7 h-7 rounded-lg border border-[#1E1E2D] flex items-center justify-center text-[#505078] hover:text-violet-400 hover:border-violet-500/30 transition-all" title="Регенерировать">
                    <RefreshCw className="w-3.5 h-3.5" />
                  </button>
                  <button className="w-7 h-7 rounded-lg border border-[#1E1E2D] flex items-center justify-center text-[#505078] hover:text-red-400 hover:border-red-500/20 transition-all" title="Удалить">
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </>
  );
}
