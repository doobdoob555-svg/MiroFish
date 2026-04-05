'use client';
import { useState } from 'react';
import Link from 'next/link';
import { Check, Zap, Crown, Building2, ArrowRight } from 'lucide-react';
import { Badge } from '@/components/ui/Badge';

const plans = [
  {
    id: 'starter',
    icon: Zap,
    name: 'Старт',
    badge: null,
    priceMonthly: 990,
    priceYearly: 790,
    tokens: 50,
    desc: 'Для тех, кто только начинает. Попробуй без риска.',
    features: [
      '50 генераций в месяц',
      '7 стилей дизайна',
      'Форматы WB и Ozon',
      'Скачать PNG / JPG',
      'История 30 дней',
      '1 пользователь',
    ],
    notIncluded: ['Брендовые шаблоны', 'Пакетная генерация', 'API доступ'],
    cta: 'Начать бесплатно',
    ctaStyle: 'btn-ghost',
    highlight: false,
  },
  {
    id: 'pro',
    icon: Crown,
    name: 'Про',
    badge: 'Популярный',
    priceMonthly: 2490,
    priceYearly: 1990,
    tokens: 300,
    desc: 'Для активных продавцов и менеджеров маркетплейсов.',
    features: [
      '300 генераций в месяц',
      '7 стилей + кастом стили',
      'Все форматы включая Instagram',
      'Экспорт PNG / JPG / PDF',
      'История навсегда',
      '3 пользователя',
      'Брендовые шаблоны',
      'Пакетная генерация (до 50)',
      'Приоритетная поддержка',
    ],
    notIncluded: ['API доступ'],
    cta: 'Начать пробный период',
    ctaStyle: 'btn-primary',
    highlight: true,
  },
  {
    id: 'agency',
    icon: Building2,
    name: 'Агентство',
    badge: 'White-label',
    priceMonthly: 7990,
    priceYearly: 6490,
    tokens: 2000,
    desc: 'Для агентств и команд. Ваш бренд, ваш продукт.',
    features: [
      '2000 генераций в месяц',
      'Все стили + неограниченный кастом',
      'Все форматы',
      'Все форматы экспорта',
      'История навсегда',
      'Неограниченные пользователи',
      'Брендовые шаблоны',
      'Пакетная генерация (до 1000)',
      'API доступ',
      'White-label (ваш домен)',
      'Персональный менеджер',
    ],
    notIncluded: [],
    cta: 'Связаться с нами',
    ctaStyle: 'btn-ghost',
    highlight: false,
  },
];

const addons = [
  { name: 'Пачка токенов 100 шт', price: '490 ₽', desc: 'Не сгорают, без срока действия' },
  { name: 'Пачка токенов 500 шт', price: '1 990 ₽', desc: 'Скидка 20%, популярный вариант' },
  { name: 'Пачка токенов 2000 шт', price: '5 990 ₽', desc: 'Скидка 40%, для агентств' },
];

export function PricingSection() {
  const [yearly, setYearly] = useState(false);

  return (
    <section id="pricing" className="py-24 relative overflow-hidden">
      <div className="glow-orb w-[500px] h-[500px] bg-violet-600/8 top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 relative z-10">
        <div className="text-center mb-10">
          <Badge variant="purple" className="mb-4">Тарифы</Badge>
          <h2 className="text-4xl sm:text-5xl font-bold tracking-tight mb-4">
            Прозрачные цены,{' '}
            <span className="gradient-text">без сюрпризов</span>
          </h2>
          <p className="text-lg text-[#8888AA] max-w-xl mx-auto mb-8">
            Подписка или токены — выбирай что удобнее. Всегда можно сменить план.
          </p>

          {/* Toggle */}
          <div className="inline-flex items-center gap-3 bg-[#0E0E18] border border-[#1E1E2D] rounded-xl p-1.5">
            <button
              onClick={() => setYearly(false)}
              className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${
                !yearly ? 'bg-violet-600 text-white shadow-lg shadow-violet-500/20' : 'text-[#8080A0] hover:text-white'
              }`}
            >
              Ежемесячно
            </button>
            <button
              onClick={() => setYearly(true)}
              className={`px-4 py-2 rounded-lg text-sm font-medium transition-all flex items-center gap-2 ${
                yearly ? 'bg-violet-600 text-white shadow-lg shadow-violet-500/20' : 'text-[#8080A0] hover:text-white'
              }`}
            >
              Ежегодно
              <span className="bg-emerald-500/20 text-emerald-400 text-[10px] px-1.5 py-0.5 rounded-full">
                −20%
              </span>
            </button>
          </div>
        </div>

        {/* Plans grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5 mb-12">
          {plans.map((plan) => {
            const Icon = plan.icon;
            const price = yearly ? plan.priceYearly : plan.priceMonthly;

            return (
              <div
                key={plan.id}
                className={`relative rounded-2xl border p-6 flex flex-col transition-all duration-300 ${
                  plan.highlight
                    ? 'border-violet-500/40 bg-gradient-to-b from-violet-900/20 to-[#0E0E18] shadow-xl shadow-violet-500/10'
                    : 'border-[#1E1E2D] bg-[#0E0E18]/80 card-glow-hover'
                }`}
              >
                {plan.badge && (
                  <div className="absolute -top-3 left-1/2 -translate-x-1/2">
                    <span className="bg-gradient-to-r from-violet-600 to-indigo-600 text-white text-xs font-semibold px-4 py-1 rounded-full shadow-lg shadow-violet-500/25">
                      {plan.badge}
                    </span>
                  </div>
                )}

                {/* Header */}
                <div className="flex items-center justify-between mb-5">
                  <div className="flex items-center gap-3">
                    <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${
                      plan.highlight ? 'bg-violet-500/20 text-violet-400' : 'bg-[#1A1A2A] text-[#8080A0]'
                    }`}>
                      <Icon className="w-5 h-5" />
                    </div>
                    <span className="text-lg font-semibold">{plan.name}</span>
                  </div>
                  <div className="text-right">
                    <div className="text-2xl font-bold">{price.toLocaleString('ru')} ₽</div>
                    <div className="text-xs text-[#5050780] text-[#505078]">/ месяц</div>
                  </div>
                </div>

                {/* Token badge */}
                <div className="bg-[#141422] border border-[#1E1E2D] rounded-xl px-4 py-2.5 mb-5">
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-[#8080A0]">Генераций в месяц</span>
                    <span className={`text-sm font-semibold ${plan.highlight ? 'text-violet-300' : 'text-white'}`}>
                      {plan.tokens.toLocaleString('ru')} шт
                    </span>
                  </div>
                </div>

                <p className="text-sm text-[#7070A0] mb-5">{plan.desc}</p>

                {/* Features */}
                <ul className="space-y-2.5 mb-6 flex-1">
                  {plan.features.map((f) => (
                    <li key={f} className="flex items-start gap-2.5 text-sm text-[#C0C0E0]">
                      <Check className="w-4 h-4 text-emerald-400 flex-shrink-0 mt-0.5" />
                      {f}
                    </li>
                  ))}
                  {plan.notIncluded.map((f) => (
                    <li key={f} className="flex items-start gap-2.5 text-sm text-[#4040600] text-[#404060] line-through">
                      <div className="w-4 h-4 flex-shrink-0" />
                      {f}
                    </li>
                  ))}
                </ul>

                <Link
                  href="/auth/register"
                  className={`flex items-center justify-center gap-2 py-3 rounded-xl text-sm font-semibold transition-all ${
                    plan.highlight
                      ? 'btn-primary text-white'
                      : 'btn-ghost text-[#C0C0E0]'
                  }`}
                >
                  {plan.cta}
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            );
          })}
        </div>

        {/* Token packs */}
        <div className="border border-[#1E1E2D] rounded-2xl p-6 bg-[#0E0E18]/60">
          <div className="text-center mb-6">
            <h3 className="text-xl font-semibold mb-1">Или купи токены без подписки</h3>
            <p className="text-sm text-[#7070A0]">Не горят, оплачиваешь только то, что нужно</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {addons.map((addon) => (
              <div
                key={addon.name}
                className="bg-[#141422] border border-[#1E1E2D] rounded-xl p-4 flex items-center justify-between card-glow-hover"
              >
                <div>
                  <div className="text-sm font-medium text-white mb-0.5">{addon.name}</div>
                  <div className="text-xs text-[#6060A0]">{addon.desc}</div>
                </div>
                <div className="text-right flex-shrink-0 ml-4">
                  <div className="text-base font-bold gradient-text">{addon.price}</div>
                  <button className="text-xs text-violet-400 hover:text-violet-300 mt-0.5">Купить →</button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
