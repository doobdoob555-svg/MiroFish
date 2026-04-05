'use client';
import Link from 'next/link';
import { ArrowRight, Zap } from 'lucide-react';

export function FinalCTA() {
  return (
    <section className="py-24 relative overflow-hidden">
      <div className="glow-orb w-[600px] h-[600px] bg-violet-600/12 top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2" />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 relative z-10 text-center">
        <div className="card-glass rounded-3xl border border-violet-500/15 p-10 sm:p-16 relative overflow-hidden">
          {/* Background gradient */}
          <div className="absolute inset-0 bg-gradient-to-br from-violet-600/10 via-transparent to-pink-600/8 pointer-events-none" />

          <div className="relative z-10">
            <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-violet-600 to-violet-800 flex items-center justify-center mx-auto mb-6 shadow-xl shadow-violet-500/30">
              <Zap className="w-7 h-7 text-white" strokeWidth={2} />
            </div>

            <h2 className="text-4xl sm:text-5xl font-bold tracking-tight mb-4">
              Начни продавать{' '}
              <span className="gradient-text">больше уже сегодня</span>
            </h2>

            <p className="text-lg text-[#8888AA] max-w-xl mx-auto mb-10">
              Первые 5 карточек — бесплатно. Без карты. Без обязательств. Просто попробуй.
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
              <Link
                href="/auth/register"
                className="btn-primary flex items-center gap-2 px-8 py-4 text-base font-semibold text-white rounded-2xl w-full sm:w-auto justify-center"
              >
                Создать первую карточку
                <ArrowRight className="w-5 h-5" />
              </Link>
              <Link
                href="#pricing"
                className="btn-ghost flex items-center gap-2 px-8 py-4 text-base font-medium text-[#C0C0E0] rounded-2xl w-full sm:w-auto justify-center"
              >
                Смотреть тарифы
              </Link>
            </div>

            {/* Trust signals */}
            <div className="flex items-center justify-center gap-6 mt-8 text-xs text-[#5050780] text-[#505078]">
              <span>✓ Без карты при регистрации</span>
              <span>✓ Отмена в любой момент</span>
              <span>✓ 5 генераций бесплатно</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
