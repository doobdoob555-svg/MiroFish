'use client';
import { DashboardHeader } from '@/components/dashboard/DashboardHeader';
import { Plus, Grid3x3, List, MoreHorizontal, ImageIcon, Clock } from 'lucide-react';
import { useState } from 'react';
import Link from 'next/link';

const projects = [
  { id: 1, name: 'Наушники Sony WH-1000XM5', cards: 8, platform: 'WB', style: 'Tech', gradient: 'from-blue-900 to-cyan-800', updated: '2 часа назад', status: 'active' },
  { id: 2, name: 'Коллекция косметики Lumia', cards: 24, platform: 'Ozon', style: 'Clean', gradient: 'from-rose-200 to-pink-300', updated: '5 часов назад', status: 'active' },
  { id: 3, name: 'Спортивное питание', cards: 16, platform: 'WB', style: 'Aggressive', gradient: 'from-orange-600 to-red-600', updated: 'Вчера', status: 'active' },
  { id: 4, name: 'Ювелирные украшения', cards: 32, platform: 'Ozon', style: 'Luxury', gradient: 'from-stone-900 to-amber-900', updated: '2 дня назад', status: 'draft' },
  { id: 5, name: 'Зимняя коллекция 2025', cards: 48, platform: 'WB', style: 'Премиум', gradient: 'from-violet-900 to-indigo-700', updated: '5 дней назад', status: 'active' },
  { id: 6, name: 'Бытовая техника кухня', cards: 12, platform: 'Ozon', style: 'Minimal', gradient: 'from-slate-600 to-slate-500', updated: '1 неделю назад', status: 'archived' },
];

const statusColors: Record<string, string> = {
  active: 'bg-emerald-500/10 text-emerald-400',
  draft: 'bg-amber-500/10 text-amber-400',
  archived: 'bg-[#2A2A40] text-[#6060A0]',
};

const statusLabels: Record<string, string> = {
  active: 'Активный',
  draft: 'Черновик',
  archived: 'Архив',
};

export default function ProjectsPage() {
  const [view, setView] = useState<'grid' | 'list'>('grid');

  return (
    <>
      <DashboardHeader title="Мои проекты" subtitle={`${projects.length} проектов`} />

      <div className="flex-1 overflow-y-auto p-6 scrollbar-thin">
        {/* Toolbar */}
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-2">
            <button
              onClick={() => setView('grid')}
              className={`w-9 h-9 rounded-xl flex items-center justify-center transition-all ${
                view === 'grid' ? 'bg-violet-500/10 text-violet-400 border border-violet-500/20' : 'text-[#6060A0] hover:bg-white/[0.04]'
              }`}
            >
              <Grid3x3 className="w-4 h-4" />
            </button>
            <button
              onClick={() => setView('list')}
              className={`w-9 h-9 rounded-xl flex items-center justify-center transition-all ${
                view === 'list' ? 'bg-violet-500/10 text-violet-400 border border-violet-500/20' : 'text-[#6060A0] hover:bg-white/[0.04]'
              }`}
            >
              <List className="w-4 h-4" />
            </button>
          </div>
          <Link
            href="/dashboard/generator"
            className="btn-primary flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-medium text-white"
          >
            <Plus className="w-4 h-4" /> Новый проект
          </Link>
        </div>

        {view === 'grid' ? (
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
            {projects.map((project) => (
              <div key={project.id} className="card-glass card-glow-hover rounded-2xl border border-[#1E1E2D] overflow-hidden group cursor-pointer">
                {/* Preview strip */}
                <div className={`h-28 bg-gradient-to-br ${project.gradient} relative`}>
                  <div className="absolute inset-0 flex items-center justify-center gap-2">
                    {[...Array(4)].map((_, i) => (
                      <div key={i} className={`rounded-lg bg-white/10 border border-white/10 ${i === 0 ? 'w-14 h-20' : 'w-12 h-16 opacity-60'}`} />
                    ))}
                  </div>
                  <button className="absolute top-2 right-2 w-7 h-7 rounded-lg bg-black/40 backdrop-blur-sm flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity hover:bg-black/60">
                    <MoreHorizontal className="w-4 h-4 text-white" />
                  </button>
                </div>

                <div className="p-4">
                  <div className="flex items-start justify-between mb-2">
                    <h3 className="text-sm font-semibold text-white leading-snug">{project.name}</h3>
                    <span className={`text-[10px] px-2 py-0.5 rounded-full font-medium ml-2 flex-shrink-0 ${statusColors[project.status]}`}>
                      {statusLabels[project.status]}
                    </span>
                  </div>

                  <div className="flex items-center gap-3 text-xs text-[#6060A0]">
                    <div className="flex items-center gap-1">
                      <ImageIcon className="w-3 h-3" />
                      {project.cards} карточек
                    </div>
                    <div className="flex items-center gap-1">
                      <Clock className="w-3 h-3" />
                      {project.updated}
                    </div>
                  </div>

                  <div className="flex items-center gap-2 mt-3">
                    <span className="text-[10px] bg-[#1A1A2A] text-[#7070A0] px-2 py-0.5 rounded-md">{project.platform}</span>
                    <span className="text-[10px] bg-[#1A1A2A] text-[#7070A0] px-2 py-0.5 rounded-md">{project.style}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="card-glass rounded-2xl border border-[#1E1E2D] overflow-hidden">
            <div className="divide-y divide-[#1E1E2D]">
              {projects.map((project) => (
                <div key={project.id} className="flex items-center gap-4 px-5 py-3.5 hover:bg-white/[0.02] transition-colors cursor-pointer">
                  <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${project.gradient} flex-shrink-0`} />
                  <div className="flex-1 min-w-0">
                    <div className="text-sm font-medium text-white">{project.name}</div>
                    <div className="text-xs text-[#5050780] text-[#505078]">{project.cards} карточек · {project.platform} · {project.style}</div>
                  </div>
                  <span className={`text-[10px] px-2 py-0.5 rounded-full font-medium flex-shrink-0 ${statusColors[project.status]}`}>
                    {statusLabels[project.status]}
                  </span>
                  <div className="text-xs text-[#404060] flex-shrink-0">{project.updated}</div>
                  <button className="w-8 h-8 rounded-lg border border-[#1E1E2D] flex items-center justify-center text-[#5050780] text-[#505078] hover:text-white transition-all flex-shrink-0">
                    <MoreHorizontal className="w-4 h-4" />
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </>
  );
}
