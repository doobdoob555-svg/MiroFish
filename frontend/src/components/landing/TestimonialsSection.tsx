'use client';
import { Star } from 'lucide-react';
import { Badge } from '@/components/ui/Badge';

const testimonials = [
  {
    name: 'Александра М.',
    role: 'Продавец WB, категория «Красота»',
    text: 'Раньше платила дизайнеру 15 000₽ в месяц за карточки. Теперь трачу 2490₽ на CardAI и получаю в 3 раза больше карточек за в 3 раза меньше времени. CTR вырос с 1.2% до 2.8%.',
    rating: 5,
    avatar: 'АМ',
    stats: '+133% CTR',
    statsColor: 'text-emerald-400',
  },
  {
    name: 'Дмитрий К.',
    role: 'Менеджер маркетплейсов, Москва',
    text: 'Веду 12 магазинов клиентов. CardAI — мой главный инструмент. За месяц создал 480 карточек. Всё красиво, всё по стандартам. Клиенты довольны, я тоже.',
    rating: 5,
    avatar: 'ДК',
    stats: '480 карточек/мес',
    statsColor: 'text-violet-400',
  },
  {
    name: 'Елена Р.',
    role: 'Фрилансер-дизайнер',
    text: 'Думала, что AI заменит меня. Оказалось — он усилил. Беру больше клиентов, делаю быстрее. Стоимость моих услуг выросла, потому что качество и скорость улучшились.',
    rating: 5,
    avatar: 'ЕР',
    stats: '+80% доход',
    statsColor: 'text-amber-400',
  },
  {
    name: 'Агентство «Маркет Про»',
    role: 'Digital-агентство, 8 сотрудников',
    text: 'Подключили white-label тариф. Теперь у нас собственный инструмент для клиентов под нашим брендом. Это продаётся как отдельная услуга и даёт +35% к выручке.',
    rating: 5,
    avatar: 'МП',
    stats: '+35% выручка',
    statsColor: 'text-blue-400',
  },
  {
    name: 'Игорь Т.',
    role: 'Ozon-продавец, электроника',
    text: 'Конкуренты используют шаблонные карточки, а мои выделяются. С Tech-стилем CarAI мои товары выглядят как продукты Apple — чисто, дорого, доверие.',
    rating: 5,
    avatar: 'ИТ',
    stats: '+3x конверсия',
    statsColor: 'text-pink-400',
  },
  {
    name: 'Светлана Г.',
    role: 'Продавец WB, одежда',
    text: 'Попробовала по совету подруги. Честно, не ожидала такого качества. Попробовала стиль «Премиум» — выглядит дороже реальной цены товара. Покупатели спрашивают, это брендовое?',
    rating: 5,
    avatar: 'СГ',
    stats: '+47% продаж',
    statsColor: 'text-emerald-400',
  },
];

export function TestimonialsSection() {
  return (
    <section className="py-24 relative overflow-hidden">
      <div className="glow-orb w-[400px] h-[400px] bg-pink-600/7 top-0 right-1/4" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 relative z-10">
        <div className="text-center mb-16">
          <Badge variant="green" className="mb-4">Отзывы</Badge>
          <h2 className="text-4xl sm:text-5xl font-bold tracking-tight mb-4">
            Что говорят{' '}
            <span className="gradient-text">наши клиенты</span>
          </h2>
          <p className="text-lg text-[#8888AA] max-w-xl mx-auto">
            Более 12 000 продавцов уже используют CardAI каждый день
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {testimonials.map((t) => (
            <div
              key={t.name}
              className="card-glass card-glow-hover rounded-2xl p-6 border border-[#1E1E2D] flex flex-col transition-all duration-300"
            >
              {/* Stars */}
              <div className="flex gap-0.5 mb-4">
                {[...Array(t.rating)].map((_, i) => (
                  <Star key={i} className="w-4 h-4 fill-amber-400 text-amber-400" />
                ))}
              </div>

              {/* Text */}
              <p className="text-sm text-[#9090B8] leading-relaxed mb-5 flex-1">
                &quot;{t.text}&quot;
              </p>

              {/* Footer */}
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 rounded-full bg-gradient-to-br from-violet-600 to-indigo-700 flex items-center justify-center text-xs font-bold text-white">
                    {t.avatar}
                  </div>
                  <div>
                    <div className="text-sm font-medium text-white">{t.name}</div>
                    <div className="text-xs text-[#6060A0]">{t.role}</div>
                  </div>
                </div>
                <div className={`text-xs font-semibold ${t.statsColor}`}>
                  {t.stats}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
