'use client';
import { DashboardHeader } from '@/components/dashboard/DashboardHeader';
import { Plus, MoreHorizontal, Star, Zap } from 'lucide-react';
import Link from 'next/link';

const templates = [
  { id: 1, name: 'Электроника — WB', style: 'Tech', uses: 34, gradient: 'from-blue-900 to-cyan-800', isDefault: true },
  { id: 2, name: 'Красота и уход — Ozon', style: 'Clean', uses: 28, gradient: 'from-rose-200 to-pink-300', isDefault: true },
  { id: 3, name: 'Спорт и питание — WB', style: 'Aggressive', uses: 19, gradient: 'from-orange-600 to-red-600', isDefault: false },
  { id: 4, name: 'Ювелирка — Ozon', style: 'Luxury', uses: 12, gradient: 'from-stone-900 to-amber-900', isDefault: false },
  { id: 5, name: 'Одежда премиум — WB', style: 'Премиум', uses: 8, gradient: 'from-violet-900 to-indigo-700', isDefault: false },
  { id: 6, name: 'Дом и интерьер — Ozon', style: 'Minimal', uses: 6, gradient: 'from-slate-600 to-slate-500', isDefault: false },
  { id: 7, name: 'Детские товары', style: 'Bright', uses: 4, gradient: 'from-yellow-400 to-orange-400', isDefault: false },
  { id: 8, name: 'Инструменты — WB', style: 'Tech', uses: 3, gradient: 'from-blue-900 to-cyan-800', isDefault: false },
];

export default function TemplatesPage() {
  return (
    <>
      <DashboardHeader title="Сохранённые шаблоны" subtitle={`${templates.length} шаблонов`} />

      <div className="flex-1 overflow-y-auto p-6 scrollbar-thin">
        <div className="flex items-center justify-between mb-5">
          <p className="text-sm text-[#7070A0]">
            Шаблоны сохраняют ваши настройки стиля, полей и формата для быстрого переиспользования
          </p>
          <button className="btn-primary flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-medium text-white flex-shrink-0 ml-4">
            <Plus className="w-4 h-4" /> Новый шаблон
          </button>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
          {templates.map((template) => (
            <div key={template.id} className="card-glass card-glow-hover rounded-2xl border border-[#1E1E2D] overflow-hidden group cursor-pointer">
              {/* Preview */}
              <div className={`aspect-[3/4] bg-gradient-to-br ${template.gradient} relative`}>
                <div className="absolute inset-0 flex flex-col items-center justify-center gap-2 p-4">
                  <div className="w-12 h-12 rounded-xl bg-white/10 border border-white/15" />
                  <div className="w-20 h-2 bg-white/20 rounded-full" />
                  <div className="w-14 h-1.5 bg-white/15 rounded-full" />
                </div>
                {template.isDefault && (
                  <div className="absolute top-2 left-2 bg-amber-500 text-white text-[9px] font-bold px-1.5 py-0.5 rounded-md flex items-center gap-1">
                    <Star className="w-2.5 h-2.5 fill-white" /> По умолчанию
                  </div>
                )}
                <button className="absolute top-2 right-2 w-7 h-7 rounded-lg bg-black/40 backdrop-blur-sm flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity hover:bg-black/60">
                  <MoreHorizontal className="w-4 h-4 text-white" />
                </button>
              </div>

              <div className="p-3">
                <div className="text-xs font-medium text-white mb-1 truncate">{template.name}</div>
                <div className="flex items-center justify-between">
                  <span className="text-[10px] bg-[#1A1A2A] text-[#7070A0] px-1.5 py-0.5 rounded-md">{template.style}</span>
                  <span className="text-[10px] text-[#5050780] text-[#505078] flex items-center gap-1">
                    <Zap className="w-2.5 h-2.5 text-amber-400" /> {template.uses}
                  </span>
                </div>

                <Link
                  href="/dashboard/generator"
                  className="mt-2.5 w-full block text-center py-1.5 rounded-lg bg-violet-500/10 border border-violet-500/15 text-[10px] font-medium text-violet-400 hover:bg-violet-500/20 transition-colors"
                >
                  Использовать
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>
    </>
  );
}
