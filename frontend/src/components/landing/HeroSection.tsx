'use client';
import Link from 'next/link';
import { ArrowRight, Play, Star, TrendingUp, Zap } from 'lucide-react';
import { Badge } from '@/components/ui/Badge';

export function HeroSection() {
  return (
    <section className="relative min-h-screen flex flex-col items-center justify-center pt-16 pb-24 overflow-hidden">
      {/* Background orbs */}
      <div className="glow-orb w-[600px] h-[600px] bg-violet-600/15 -top-40 -left-40" />
      <div className="glow-orb w-[500px] h-[500px] bg-pink-600/10 -bottom-20 -right-40" />
      <div className="glow-orb w-[300px] h-[300px] bg-indigo-600/12 top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2" />

      {/* Grid pattern */}
      <div
        className="absolute inset-0 opacity-[0.025]"
        style={{
          backgroundImage: 'linear-gradient(rgba(139,92,246,1) 1px, transparent 1px), linear-gradient(90deg, rgba(139,92,246,1) 1px, transparent 1px)',
          backgroundSize: '60px 60px',
        }}
      />

      <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 text-center">
        {/* Trust badge */}
        <div className="inline-flex items-center gap-2 mb-8">
          <Badge variant="purple">
            <Zap className="w-3 h-3" />
            Новый AI-генератор карточек
          </Badge>
        </div>

        {/* Headline */}
        <h1 className="text-5xl sm:text-6xl md:text-7xl font-bold tracking-tight leading-[1.05] mb-6">
          Карточки товаров,{' '}
          <br className="hidden sm:block" />
          которые{' '}
          <span className="gradient-text">продают сами</span>
        </h1>

        {/* Subheadline */}
        <p className="text-lg sm:text-xl text-[#8888AA] max-w-2xl mx-auto mb-4 leading-relaxed">
          Загрузи фото — получи профессиональную карточку с инфографикой для Wildberries и Ozon за&nbsp;30&nbsp;секунд. Без дизайнера. Без Photoshop.
        </p>

        {/* Social proof line */}
        <div className="flex items-center justify-center gap-4 mb-10 text-sm text-[#6868A0]">
          <div className="flex items-center gap-1.5">
            <div className="flex">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
              ))}
            </div>
            <span className="text-[#9090B0]">4.9 / 5</span>
          </div>
          <div className="w-px h-4 bg-[#2A2A40]" />
          <div className="flex items-center gap-1.5">
            <TrendingUp className="w-3.5 h-3.5 text-emerald-400" />
            <span className="text-[#9090B0]">+40% к CTR в среднем</span>
          </div>
          <div className="w-px h-4 bg-[#2A2A40] hidden sm:block" />
          <span className="text-[#9090B0] hidden sm:block">Более 12 000 продавцов</span>
        </div>

        {/* CTA buttons */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-3 mb-16">
          <Link
            href="/auth/register"
            className="btn-primary flex items-center gap-2 px-7 py-3.5 text-base font-semibold text-white rounded-2xl w-full sm:w-auto justify-center"
          >
            Создать карточку бесплатно
            <ArrowRight className="w-4 h-4" />
          </Link>
          <button className="btn-ghost flex items-center gap-2 px-7 py-3.5 text-base font-medium text-[#C0C0E0] rounded-2xl w-full sm:w-auto justify-center">
            <div className="w-6 h-6 rounded-full bg-white/10 flex items-center justify-center">
              <Play className="w-3 h-3 fill-current ml-0.5" />
            </div>
            Смотреть демо
          </button>
        </div>

        {/* Hero mockup */}
        <div className="relative max-w-4xl mx-auto">
          {/* Main mockup card */}
          <div className="card-glass card-glow rounded-2xl overflow-hidden">
            {/* Browser bar */}
            <div className="flex items-center gap-2 px-5 py-3.5 border-b border-[#1E1E2D] bg-[#0E0E18]/60">
              <div className="flex gap-1.5">
                <div className="w-3 h-3 rounded-full bg-[#FF5F56]" />
                <div className="w-3 h-3 rounded-full bg-[#FFBD2E]" />
                <div className="w-3 h-3 rounded-full bg-[#27C93F]" />
              </div>
              <div className="flex-1 flex justify-center">
                <div className="bg-[#1A1A28] rounded-md px-4 py-1 text-xs text-[#5050780] text-[#6060A0]">
                  app.cardai.ru/generator
                </div>
              </div>
            </div>

            {/* Dashboard preview */}
            <div className="p-6 bg-gradient-to-b from-[#0E0E18] to-[#08080C]">
              <div className="grid grid-cols-3 gap-4">
                {/* Left panel */}
                <div className="col-span-1 space-y-3">
                  <div className="bg-[#14141F] rounded-xl p-4 border border-[#1E1E2D]">
                    <div className="text-xs text-[#5050780] text-[#505080] mb-3 font-medium uppercase tracking-wider">Загрузка</div>
                    <div className="aspect-square bg-[#1A1A2A] rounded-lg border-2 border-dashed border-violet-500/20 flex items-center justify-center">
                      <div className="text-center">
                        <div className="w-8 h-8 rounded-lg bg-violet-500/10 flex items-center justify-center mx-auto mb-2">
                          <Zap className="w-4 h-4 text-violet-400" />
                        </div>
                        <div className="text-xs text-[#4040680] text-[#404068]">Перетащи фото</div>
                      </div>
                    </div>
                  </div>
                  <div className="space-y-2">
                    {['Название товара', 'Цена', 'Скидка'].map((label) => (
                      <div key={label} className="bg-[#14141F] rounded-lg px-3 py-2.5 border border-[#1E1E2D]">
                        <div className="text-xs text-[#404068] mb-1">{label}</div>
                        <div className="h-2 bg-[#252535] rounded-full w-3/4" />
                      </div>
                    ))}
                  </div>
                </div>

                {/* Right panel - previews */}
                <div className="col-span-2 grid grid-cols-2 gap-3">
                  {[
                    { label: 'Яркий', color: 'from-orange-500 to-pink-500', active: true },
                    { label: 'Премиум', color: 'from-violet-600 to-indigo-600', active: false },
                    { label: 'Минимализм', color: 'from-slate-600 to-slate-700', active: false },
                    { label: 'Luxury', color: 'from-amber-700 to-yellow-600', active: false },
                  ].map((style) => (
                    <div
                      key={style.label}
                      className={`relative rounded-xl overflow-hidden aspect-[4/5] ${style.active ? 'ring-2 ring-violet-500' : ''}`}
                    >
                      <div className={`absolute inset-0 bg-gradient-to-br ${style.color} opacity-80`} />
                      <div className="absolute inset-0 p-3 flex flex-col justify-end">
                        <div className="h-1.5 bg-white/30 rounded-full mb-1.5 w-3/4" />
                        <div className="h-1.5 bg-white/20 rounded-full w-1/2" />
                        <div className="mt-2 flex items-center justify-between">
                          <div className="text-[10px] text-white/60 font-medium">{style.label}</div>
                          {style.active && (
                            <div className="w-4 h-4 rounded-full bg-violet-500 flex items-center justify-center">
                              <div className="w-2 h-2 rounded-full bg-white" />
                            </div>
                          )}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Floating stat cards */}
          <div className="absolute -left-6 top-1/3 card-glass rounded-xl p-3 hidden md:block animate-float">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-lg bg-emerald-500/20 flex items-center justify-center">
                <TrendingUp className="w-4 h-4 text-emerald-400" />
              </div>
              <div>
                <div className="text-xs text-[#6060A0]">Конверсия</div>
                <div className="text-sm font-semibold text-emerald-400">+42%</div>
              </div>
            </div>
          </div>

          <div className="absolute -right-6 bottom-1/3 card-glass rounded-xl p-3 hidden md:block animate-float-delayed">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-lg bg-violet-500/20 flex items-center justify-center">
                <Zap className="w-4 h-4 text-violet-400" />
              </div>
              <div>
                <div className="text-xs text-[#6060A0]">Генерация</div>
                <div className="text-sm font-semibold">30 сек</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
