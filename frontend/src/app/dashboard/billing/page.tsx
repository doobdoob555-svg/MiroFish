'use client';
import { DashboardHeader } from '@/components/dashboard/DashboardHeader';
import { Crown, Zap, Check, ArrowRight, CreditCard, Plus } from 'lucide-react';

const usageItems = [
  { label: 'Апрель 2025', used: 122, total: 300 },
  { label: 'Март 2025', used: 287, total: 300 },
  { label: 'Февраль 2025', used: 256, total: 300 },
];

export default function BillingPage() {
  return (
    <>
      <DashboardHeader title="Тариф и баланс" subtitle="Управление подпиской и токенами" />

      <div className="flex-1 overflow-y-auto p-6 scrollbar-thin space-y-6">
        {/* Current plan */}
        <div className="card-glass rounded-2xl border border-violet-500/25 bg-gradient-to-br from-violet-600/10 to-transparent p-6">
          <div className="flex items-start justify-between">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-xl bg-violet-500/15 flex items-center justify-center">
                <Crown className="w-6 h-6 text-violet-400" />
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <h2 className="text-lg font-semibold text-white">Тариф Про</h2>
                  <span className="bg-violet-500 text-white text-[10px] font-bold px-2 py-0.5 rounded-full">Активен</span>
                </div>
                <p className="text-sm text-[#8080A0]">Следующее списание: 5 мая 2025 · 2 490 ₽</p>
              </div>
            </div>
            <button className="btn-ghost px-4 py-2 rounded-xl text-sm font-medium text-[#C0C0E0]">
              Сменить тариф
            </button>
          </div>

          <div className="mt-6 grid grid-cols-3 gap-4">
            {[
              { label: 'Токенов в месяц', value: '300', icon: Zap },
              { label: 'Осталось', value: '178', icon: Zap },
              { label: 'Дней до продления', value: '30', icon: CreditCard },
            ].map((item) => {
              const Icon = item.icon;
              return (
                <div key={item.label} className="bg-[#0E0E1A] rounded-xl p-3 border border-[#1E1E2D]">
                  <div className="flex items-center gap-2 mb-1">
                    <Icon className="w-3.5 h-3.5 text-[#6060A0]" />
                    <span className="text-xs text-[#6060A0]">{item.label}</span>
                  </div>
                  <div className="text-xl font-bold text-white">{item.value}</div>
                </div>
              );
            })}
          </div>

          {/* Progress bar */}
          <div className="mt-4">
            <div className="flex items-center justify-between mb-1.5">
              <span className="text-xs text-[#6060A0]">Использовано</span>
              <span className="text-xs text-[#9090B0]">122 / 300</span>
            </div>
            <div className="h-2 bg-[#1A1A2A] rounded-full overflow-hidden">
              <div className="h-full w-[40%] bg-gradient-to-r from-violet-600 to-indigo-500 rounded-full" />
            </div>
          </div>
        </div>

        {/* Token packs */}
        <div>
          <h3 className="text-sm font-semibold text-white mb-3">Докупить токены</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
            {[
              { name: '100 токенов', price: '490 ₽', per: '4.9₽/шт', popular: false },
              { name: '500 токенов', price: '1 990 ₽', per: '3.98₽/шт · −20%', popular: true },
              { name: '2000 токенов', price: '5 990 ₽', per: '2.99₽/шт · −40%', popular: false },
            ].map((pack) => (
              <div
                key={pack.name}
                className={`rounded-xl border p-4 relative ${
                  pack.popular
                    ? 'border-violet-500/30 bg-violet-500/5'
                    : 'border-[#1E1E2D] bg-[#0E0E1A]'
                }`}
              >
                {pack.popular && (
                  <span className="absolute -top-2.5 left-4 bg-violet-600 text-white text-[10px] font-bold px-2 py-0.5 rounded-full">
                    Выгодно
                  </span>
                )}
                <div className="flex items-center gap-2 mb-1">
                  <Zap className="w-4 h-4 text-amber-400" />
                  <span className="text-sm font-medium text-white">{pack.name}</span>
                </div>
                <div className="text-lg font-bold text-white mb-0.5">{pack.price}</div>
                <div className="text-xs text-[#6060A0] mb-3">{pack.per}</div>
                <button className={`w-full py-2 rounded-lg text-xs font-medium transition-all ${
                  pack.popular ? 'btn-primary text-white' : 'btn-ghost text-[#C0C0E0]'
                }`}>
                  Купить
                </button>
              </div>
            ))}
          </div>
        </div>

        {/* Payment method */}
        <div>
          <h3 className="text-sm font-semibold text-white mb-3">Способ оплаты</h3>
          <div className="card-glass rounded-xl border border-[#1E1E2D] p-4 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-7 bg-gradient-to-br from-blue-600 to-blue-800 rounded flex items-center justify-center">
                <span className="text-[9px] font-bold text-white">VISA</span>
              </div>
              <div>
                <div className="text-sm text-white">•••• •••• •••• 4242</div>
                <div className="text-xs text-[#5050780] text-[#505078]">Истекает 12/27</div>
              </div>
            </div>
            <button className="btn-ghost flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs text-[#C0C0E0]">
              <Plus className="w-3 h-3" /> Добавить карту
            </button>
          </div>
        </div>

        {/* History */}
        <div>
          <h3 className="text-sm font-semibold text-white mb-3">История платежей</h3>
          <div className="card-glass rounded-xl border border-[#1E1E2D] overflow-hidden">
            <div className="divide-y divide-[#1E1E2D]">
              {usageItems.map((item) => (
                <div key={item.label} className="px-4 py-3 flex items-center justify-between">
                  <div>
                    <div className="text-sm text-[#C0C0E0]">Тариф Про · {item.label}</div>
                    <div className="text-xs text-[#5050780] text-[#505078]">Использовано: {item.used}/{item.total} токенов</div>
                  </div>
                  <div className="flex items-center gap-3">
                    <span className="text-sm font-medium text-white">2 490 ₽</span>
                    <span className="bg-emerald-500/10 text-emerald-400 text-[10px] px-2 py-0.5 rounded-full">Оплачено</span>
                    <button className="text-xs text-violet-400 hover:text-violet-300">Квитанция →</button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Upgrade CTA */}
        <div className="card-glass rounded-2xl border border-amber-500/15 bg-gradient-to-br from-amber-500/5 to-transparent p-5 flex items-center gap-4">
          <div className="w-12 h-12 rounded-xl bg-amber-500/10 flex items-center justify-center flex-shrink-0">
            <Crown className="w-6 h-6 text-amber-400" />
          </div>
          <div className="flex-1">
            <h4 className="text-sm font-semibold text-white mb-0.5">Переходи на Агентство</h4>
            <p className="text-xs text-[#7070A0]">2000 токенов, белый лейбл, API, неограниченная команда</p>
          </div>
          <button className="btn-ghost flex items-center gap-1.5 px-4 py-2 rounded-xl text-sm font-medium text-amber-400 border-amber-500/20 flex-shrink-0 whitespace-nowrap">
            Узнать больше <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </>
  );
}
