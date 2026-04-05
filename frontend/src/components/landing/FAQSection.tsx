'use client';
import { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { Badge } from '@/components/ui/Badge';

const faqs = [
  {
    q: 'Как быстро создаётся карточка?',
    a: 'Генерация одной карточки занимает от 15 до 60 секунд в зависимости от сложности стиля. Полный набор из 8 слайдов — около 2–3 минут. При пакетной генерации скорость ещё выше.',
  },
  {
    q: 'Соответствуют ли карточки требованиям WB и Ozon?',
    a: 'Да. Для каждой площадки мы используем актуальные форматы, разрешения и требования. Карточки проходят модерацию без отклонений. Обновляем стандарты при каждом изменении требований площадок.',
  },
  {
    q: 'Что такое токены и как они работают?',
    a: 'Токен = 1 генерация карточки. Токены из подписки обновляются каждый месяц. Купленные токены не сгорают и не имеют срока действия. Вы можете использовать их в любое время.',
  },
  {
    q: 'Могу ли я редактировать результат?',
    a: 'Да. После генерации доступен встроенный редактор — изменить текст, цвет, расположение элементов. Для глубокой правки экспортируй в PNG и доработай в Figma или Photoshop.',
  },
  {
    q: 'Можно ли использовать свои шрифты и цвета бренда?',
    a: 'На тарифе Про и выше доступны брендовые шаблоны — загрузите логотип, выберите цвета и шрифты. Все новые карточки будут генерироваться в вашем фирменном стиле.',
  },
  {
    q: 'Что такое white-label и как это работает?',
    a: 'Агентский тариф позволяет работать под своим брендом. Ваши клиенты будут видеть ваш логотип, ваш домен. Можно создавать аккаунты для клиентов и управлять ими из одного кабинета.',
  },
  {
    q: 'Есть ли API для интеграции?',
    a: 'API доступен на тарифе Агентство. Позволяет интегрировать генерацию карточек в ваши CMS, ERP или другие инструменты. Документация доступна в личном кабинете.',
  },
  {
    q: 'Как отменить подписку?',
    a: 'В любой момент из личного кабинета в разделе «Тариф». Никаких звонков и писем. Подписка продолжает работать до конца оплаченного периода.',
  },
];

export function FAQSection() {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <section id="faq" className="py-24 relative overflow-hidden">
      <div className="glow-orb w-[300px] h-[300px] bg-violet-600/8 bottom-1/4 left-1/4" />

      <div className="max-w-3xl mx-auto px-4 sm:px-6 relative z-10">
        <div className="text-center mb-16">
          <Badge variant="purple" className="mb-4">FAQ</Badge>
          <h2 className="text-4xl sm:text-5xl font-bold tracking-tight mb-4">
            Ответы на{' '}
            <span className="gradient-text">частые вопросы</span>
          </h2>
        </div>

        <div className="space-y-2">
          {faqs.map((faq, i) => (
            <div
              key={i}
              className={`border rounded-xl overflow-hidden transition-all duration-200 ${
                open === i
                  ? 'border-violet-500/30 bg-violet-500/5'
                  : 'border-[#1E1E2D] bg-[#0E0E18]/60 hover:border-[#2E2E45]'
              }`}
            >
              <button
                className="w-full flex items-center justify-between px-5 py-4 text-left"
                onClick={() => setOpen(open === i ? null : i)}
              >
                <span className={`text-sm font-medium pr-4 ${open === i ? 'text-white' : 'text-[#C0C0E0]'}`}>
                  {faq.q}
                </span>
                <ChevronDown
                  className={`w-4 h-4 flex-shrink-0 text-[#6060A0] transition-transform duration-200 ${
                    open === i ? 'rotate-180' : ''
                  }`}
                />
              </button>
              {open === i && (
                <div className="px-5 pb-4">
                  <p className="text-sm text-[#8080A8] leading-relaxed">{faq.a}</p>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
