'use client';
import { Badge } from '@/components/ui/Badge';
import { ShoppingBag, LayoutDashboard, Brush, Building2 } from 'lucide-react';

const audiences = [
  {
    icon: ShoppingBag,
    title: 'Продавцы WB и Ozon',
    desc: 'Создавайте карточки товаров профессионального уровня без дизайнера. Больше не нужно тратить по 2000₽ за слайд.',
    bullets: [
      'Карточки под стандарты WB и Ozon',
      'Форматы для всех категорий',
      'Пакетная загрузка каталога',
      'А/Б тест вариантов дизайна',
    ],
    gradient: 'from-violet-600/20 to-indigo-600/10',
    borderColor: 'border-violet-500/20',
    iconColor: 'bg-violet-500/10 text-violet-400',
    badge: { label: 'Основная ЦА', variant: 'purple' as const },
  },
  {
    icon: LayoutDashboard,
    title: 'Менеджеры маркетплейсов',
    desc: 'Управляйте сотнями карточек быстро. Делегируйте дизайн AI и фокусируйтесь на стратегии.',
    bullets: [
      'Команда и совместная работа',
      'Хранение всей истории проектов',
      'Шаблоны для брендов',
      'API для интеграции в CMS',
    ],
    gradient: 'from-blue-600/20 to-cyan-600/10',
    borderColor: 'border-blue-500/20',
    iconColor: 'bg-blue-500/10 text-blue-400',
    badge: { label: 'Профи', variant: 'blue' as const },
  },
  {
    icon: Brush,
    title: 'Дизайнеры',
    desc: 'Ускоряйте работу в 10 раз. Используйте CardAI как базу, а доводите до идеала в своих инструментах.',
    bullets: [
      'Экспорт в PSD и Figma',
      'Кастомизация каждого элемента',
      'Сохранение бренд-гайдов',
      'White-label для клиентов',
    ],
    gradient: 'from-pink-600/20 to-rose-600/10',
    borderColor: 'border-pink-500/20',
    iconColor: 'bg-pink-500/10 text-pink-400',
    badge: { label: 'Дизайнеры', variant: 'pink' as const },
  },
  {
    icon: Building2,
    title: 'Агентства',
    desc: 'White-label платформа для агентств. Работайте под своим брендом, масштабируйтесь без найма.',
    bullets: [
      'Ваш домен и лого',
      'Неограниченные аккаунты клиентов',
      'Приоритетная поддержка',
      'Расширенный API доступ',
    ],
    gradient: 'from-amber-600/20 to-orange-600/10',
    borderColor: 'border-amber-500/20',
    iconColor: 'bg-amber-500/10 text-amber-400',
    badge: { label: 'Агентства', variant: 'gold' as const },
  },
];

export function ForWhom() {
  return (
    <section className="py-24 relative overflow-hidden">
      <div className="glow-orb w-[500px] h-[400px] bg-indigo-600/6 top-1/2 right-0 -translate-y-1/2" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 relative z-10">
        <div className="text-center mb-16">
          <Badge variant="purple" className="mb-4">Аудитория</Badge>
          <h2 className="text-4xl sm:text-5xl font-bold tracking-tight mb-4">
            Для кого{' '}
            <span className="gradient-text">CardAI</span>
          </h2>
          <p className="text-lg text-[#8888AA] max-w-xl mx-auto">
            Платформа создана для тех, кто продаёт и хочет продавать больше
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {audiences.map((aud) => {
            const Icon = aud.icon;
            return (
              <div
                key={aud.title}
                className={`relative rounded-2xl border p-6 bg-gradient-to-br ${aud.gradient} ${aud.borderColor} card-glow-hover transition-all duration-300`}
              >
                <div className="flex items-start justify-between mb-4">
                  <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${aud.iconColor}`}>
                    <Icon className="w-6 h-6" />
                  </div>
                  <Badge variant={aud.badge.variant}>{aud.badge.label}</Badge>
                </div>

                <h3 className="text-xl font-semibold text-white mb-2">{aud.title}</h3>
                <p className="text-sm text-[#8080A8] mb-5 leading-relaxed">{aud.desc}</p>

                <ul className="space-y-2">
                  {aud.bullets.map((b) => (
                    <li key={b} className="flex items-center gap-2.5 text-sm text-[#9090C0]">
                      <div className="w-1.5 h-1.5 rounded-full bg-current opacity-50 flex-shrink-0" />
                      {b}
                    </li>
                  ))}
                </ul>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
