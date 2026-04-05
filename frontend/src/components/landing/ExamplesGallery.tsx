'use client';
import { Badge } from '@/components/ui/Badge';
import { ArrowRight } from 'lucide-react';
import Link from 'next/link';

const examples = [
  {
    id: 1,
    category: 'Электроника',
    platform: 'Wildberries',
    style: 'Tech',
    gradient: 'from-blue-900 to-cyan-800',
    price: '4 990 ₽',
    oldPrice: '7 490 ₽',
    tag: '-33%',
    title: 'Умные наушники',
    features: ['40ч работы', 'ANC', 'Hi-Fi звук'],
    stats: { ctr: '+58%', conv: '+34%' },
  },
  {
    id: 2,
    category: 'Красота',
    platform: 'Ozon',
    style: 'Clean',
    gradient: 'from-rose-300 to-pink-400',
    price: '1 490 ₽',
    oldPrice: '2 200 ₽',
    tag: '-32%',
    title: 'Сыворотка для лица',
    features: ['Гиалуронка', 'SPF 30', 'Веган'],
    stats: { ctr: '+45%', conv: '+28%' },
  },
  {
    id: 3,
    category: 'Спорт',
    platform: 'Wildberries',
    style: 'Aggressive',
    gradient: 'from-orange-600 to-red-600',
    price: '2 990 ₽',
    oldPrice: '5 000 ₽',
    tag: '-40%',
    title: 'Протеин 2кг',
    features: ['30г белка', '0 сахара', 'BCAA'],
    stats: { ctr: '+72%', conv: '+51%' },
  },
  {
    id: 4,
    category: 'Ювелирка',
    platform: 'Ozon',
    style: 'Luxury',
    gradient: 'from-stone-900 to-amber-900',
    price: '9 990 ₽',
    oldPrice: '14 500 ₽',
    tag: '-31%',
    title: 'Золотое кольцо',
    features: ['585 проба', 'Сертификат', 'Гравировка'],
    stats: { ctr: '+39%', conv: '+22%' },
  },
  {
    id: 5,
    category: 'Дом',
    platform: 'Wildberries',
    style: 'Минимализм',
    gradient: 'from-slate-600 to-slate-700',
    price: '3 490 ₽',
    oldPrice: '4 990 ₽',
    tag: '-30%',
    title: 'Диффузор',
    features: ['500мл', 'USB-C', 'Таймер 8ч'],
    stats: { ctr: '+31%', conv: '+19%' },
  },
  {
    id: 6,
    category: 'Одежда',
    platform: 'Ozon',
    style: 'Премиум',
    gradient: 'from-violet-900 to-indigo-700',
    price: '5 990 ₽',
    oldPrice: '8 990 ₽',
    tag: '-33%',
    title: 'Куртка зимняя',
    features: ['-30°C', 'Водостойкая', 'Пуховый наполн.'],
    stats: { ctr: '+49%', conv: '+37%' },
  },
];

export function ExamplesGallery() {
  return (
    <section id="examples" className="py-24 relative overflow-hidden">
      <div className="glow-orb w-[600px] h-[400px] bg-pink-600/6 bottom-0 left-0" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 relative z-10">
        <div className="text-center mb-16">
          <Badge variant="pink" className="mb-4">Примеры</Badge>
          <h2 className="text-4xl sm:text-5xl font-bold tracking-tight mb-4">
            Реальные результаты{' '}
            <span className="gradient-text">наших клиентов</span>
          </h2>
          <p className="text-lg text-[#8888AA] max-w-xl mx-auto">
            Карточки, которые уже продают на Wildberries и Ozon прямо сейчас
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 gap-4 sm:gap-5">
          {examples.map((ex) => (
            <div
              key={ex.id}
              className="group card-glass card-glow-hover rounded-2xl overflow-hidden border border-[#1E1E2D] cursor-pointer"
            >
              {/* Card preview */}
              <div className={`relative aspect-[3/4] bg-gradient-to-br ${ex.gradient}`}>
                <div className="absolute inset-0 p-4 flex flex-col justify-between">
                  {/* Platform badge */}
                  <div className="flex items-center justify-between">
                    <span className="bg-black/30 backdrop-blur-sm text-white/80 text-[10px] px-2.5 py-1 rounded-full">
                      {ex.platform}
                    </span>
                    <span className="bg-red-500 text-white text-[10px] font-bold px-2 py-0.5 rounded-md">
                      {ex.tag}
                    </span>
                  </div>

                  {/* Product placeholder */}
                  <div className="flex-1 flex items-center justify-center py-4">
                    <div className="w-20 h-20 sm:w-24 sm:h-24 rounded-xl bg-white/15 backdrop-blur-sm border border-white/20" />
                  </div>

                  {/* Info */}
                  <div>
                    <div className="text-white text-xs sm:text-sm font-semibold mb-1">{ex.title}</div>
                    <div className="flex flex-wrap gap-1 mb-2">
                      {ex.features.map((f) => (
                        <span key={f} className="bg-white/15 text-white/70 text-[9px] px-1.5 py-0.5 rounded">
                          {f}
                        </span>
                      ))}
                    </div>
                    <div className="flex items-end justify-between">
                      <div>
                        <div className="text-white/40 text-[10px] line-through">{ex.oldPrice}</div>
                        <div className="text-white font-bold text-base sm:text-lg">{ex.price}</div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Stats */}
              <div className="p-3 flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="text-center">
                    <div className="text-emerald-400 text-xs font-semibold">{ex.stats.ctr}</div>
                    <div className="text-[#5050780] text-[10px] text-[#505078]">CTR</div>
                  </div>
                  <div className="text-center">
                    <div className="text-violet-400 text-xs font-semibold">{ex.stats.conv}</div>
                    <div className="text-[#505078] text-[10px]">Конв.</div>
                  </div>
                </div>
                <div className="flex items-center gap-1.5">
                  <span className="text-[10px] text-[#505078]">{ex.style}</span>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center mt-12">
          <Link
            href="/auth/register"
            className="inline-flex items-center gap-2 btn-ghost px-6 py-3 rounded-xl text-sm font-medium text-[#C0C0E0]"
          >
            Смотреть все примеры
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </section>
  );
}
