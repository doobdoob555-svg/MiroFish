'use client';
import { useState } from 'react';
import { Badge } from '@/components/ui/Badge';

const styles = [
  {
    id: 'bright',
    name: 'Яркий',
    desc: 'Взрывные цвета, высокий контраст. Максимальное внимание в ленте.',
    gradient: 'from-orange-500 via-red-500 to-pink-600',
    tag: 'Популярный',
    tagColor: 'pink' as const,
    accent: '#F97316',
  },
  {
    id: 'premium',
    name: 'Премиум',
    desc: 'Глубокие тёмные тона, золотые акценты. Для товаров среднего+ сегмента.',
    gradient: 'from-violet-900 via-violet-700 to-indigo-600',
    tag: 'Тренд',
    tagColor: 'purple' as const,
    accent: '#8B5CF6',
  },
  {
    id: 'minimal',
    name: 'Минимализм',
    desc: 'Воздух, пространство, белый фон. Чистый и современный.',
    gradient: 'from-slate-700 via-slate-600 to-slate-500',
    tag: 'Чистый',
    tagColor: 'blue' as const,
    accent: '#64748B',
  },
  {
    id: 'luxury',
    name: 'Luxury',
    desc: 'Чёрный + золото. Для люксовых брендов и дорогих категорий.',
    gradient: 'from-yellow-900 via-amber-700 to-yellow-600',
    tag: 'Премиум',
    tagColor: 'gold' as const,
    accent: '#D97706',
  },
  {
    id: 'tech',
    name: 'Tech',
    desc: 'Синие акценты, сетка, технологичность. Идеально для электроники.',
    gradient: 'from-blue-900 via-blue-700 to-cyan-600',
    tag: 'Электроника',
    tagColor: 'blue' as const,
    accent: '#2563EB',
  },
  {
    id: 'clean',
    name: 'Clean',
    desc: 'Мягкие пастельные цвета. Для косметики, одежды, lifestyle.',
    gradient: 'from-rose-300 via-pink-300 to-purple-300',
    tag: 'Лайфстайл',
    tagColor: 'pink' as const,
    accent: '#F9A8D4',
  },
  {
    id: 'aggressive',
    name: 'Aggressive Sales',
    desc: 'Максимально агрессивный продающий дизайн. Скидки, цены, CTA.',
    gradient: 'from-red-700 via-orange-600 to-yellow-500',
    tag: 'Распродажа',
    tagColor: 'pink' as const,
    accent: '#EF4444',
  },
];

export function StylesSection() {
  const [active, setActive] = useState('premium');

  const activeStyle = styles.find((s) => s.id === active) || styles[0];

  return (
    <section id="styles" className="py-24 relative overflow-hidden">
      <div className="glow-orb w-[500px] h-[500px] bg-indigo-600/8 top-0 right-0" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 relative z-10">
        <div className="text-center mb-16">
          <Badge variant="purple" className="mb-4">Стили</Badge>
          <h2 className="text-4xl sm:text-5xl font-bold tracking-tight mb-4">
            7 стилей под{' '}
            <span className="gradient-text">любую нишу</span>
          </h2>
          <p className="text-lg text-[#8888AA] max-w-xl mx-auto">
            Каждый стиль настроен под конкретную категорию товаров и целевую аудиторию
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
          {/* Style picker */}
          <div className="grid grid-cols-1 gap-2">
            {styles.map((style) => (
              <button
                key={style.id}
                onClick={() => setActive(style.id)}
                className={`flex items-center gap-4 p-4 rounded-xl border transition-all duration-200 text-left ${
                  active === style.id
                    ? 'bg-violet-500/10 border-violet-500/30 shadow-lg shadow-violet-500/10'
                    : 'border-[#1E1E2D] hover:border-[#2E2E45] hover:bg-white/[0.02]'
                }`}
              >
                <div className={`w-10 h-10 rounded-lg bg-gradient-to-br ${style.gradient} flex-shrink-0`} />
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 mb-0.5">
                    <span className="text-sm font-medium text-white">{style.name}</span>
                    <Badge variant={style.tagColor} className="text-[10px] py-0.5 px-2">
                      {style.tag}
                    </Badge>
                  </div>
                  <p className="text-xs text-[#6060A0] truncate">{style.desc}</p>
                </div>
                {active === style.id && (
                  <div className="w-2 h-2 rounded-full bg-violet-400 flex-shrink-0" />
                )}
              </button>
            ))}
          </div>

          {/* Preview */}
          <div className="relative">
            <div className="card-glass rounded-2xl overflow-hidden border border-[#1E1E2D] aspect-[3/4] max-w-xs mx-auto">
              <div className={`absolute inset-0 bg-gradient-to-br ${activeStyle.gradient}`} />

              <div className="absolute inset-0 p-6 flex flex-col justify-between">
                {/* Top badge */}
                <div className="self-start">
                  <span className="bg-white/20 backdrop-blur-sm text-white text-xs font-medium px-3 py-1 rounded-full">
                    {activeStyle.name}
                  </span>
                </div>

                {/* Fake product area */}
                <div className="flex-1 flex items-center justify-center my-6">
                  <div className="w-32 h-32 rounded-2xl bg-white/10 backdrop-blur-sm border border-white/20 flex items-center justify-center">
                    <div className="w-20 h-20 rounded-xl bg-white/20" />
                  </div>
                </div>

                {/* Bottom info */}
                <div className="space-y-2">
                  <div className="h-3 bg-white/30 rounded-full w-3/4" />
                  <div className="h-2.5 bg-white/20 rounded-full w-1/2" />
                  <div className="flex items-center justify-between mt-3">
                    <div>
                      <div className="text-white/50 text-xs line-through">2 990 ₽</div>
                      <div className="text-white text-xl font-bold">1 990 ₽</div>
                    </div>
                    <div className="bg-red-500 text-white text-xs font-bold px-2.5 py-1 rounded-lg">
                      -33%
                    </div>
                  </div>
                  <div className="mt-2 bg-white/20 backdrop-blur-sm rounded-xl py-2 px-4 text-center">
                    <span className="text-white text-sm font-medium">Купить сейчас →</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Style name overlay */}
            <div className="absolute -bottom-4 left-1/2 -translate-x-1/2 whitespace-nowrap">
              <div className="card-glass rounded-full px-4 py-1.5 border border-[#1E1E2D]">
                <span className="text-sm font-medium gradient-text">{activeStyle.name}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
