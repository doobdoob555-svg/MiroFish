'use client';
import { Badge } from '@/components/ui/Badge';
import {
  Zap, Shield, Layers, BarChart3, RefreshCw, Globe,
  Palette, FileImage, Users, Sparkles, Clock, TrendingUp,
} from 'lucide-react';

const features = [
  {
    icon: Zap,
    title: '30 секунд на карточку',
    desc: 'AI генерирует полный набор карточек товара быстрее, чем дизайнер открывает Photoshop.',
    color: 'amber',
  },
  {
    icon: Sparkles,
    title: 'AI-текст и инфографика',
    desc: 'Автоматическое создание продающих подписей, иконок преимуществ и инфоблоков.',
    color: 'violet',
  },
  {
    icon: Layers,
    title: 'Готово для площадок',
    desc: 'Форматы и требования WB, Ozon, Instagram адаптированы автоматически. Никаких ошибок модерации.',
    color: 'blue',
  },
  {
    icon: Palette,
    title: '7 профессиональных стилей',
    desc: 'Каждый стиль настроен под нишу и целевую аудиторию. Яркий, luxury, tech, clean и другие.',
    color: 'pink',
  },
  {
    icon: FileImage,
    title: 'Пакетная генерация',
    desc: 'Загружай сразу 50+ товаров через Excel и получай все карточки одним архивом.',
    color: 'emerald',
  },
  {
    icon: RefreshCw,
    title: 'Регенерация вариантов',
    desc: 'Не понравился результат — нажми ещё раз. Каждый раз уникальный дизайн.',
    color: 'orange',
  },
  {
    icon: Shield,
    title: 'Уникальный дизайн',
    desc: 'AI никогда не повторяет один и тот же результат. Ваши карточки не похожи на конкурентов.',
    color: 'violet',
  },
  {
    icon: BarChart3,
    title: 'Аналитика эффективности',
    desc: 'Отслеживай CTR и конверсию по каждой карточке прямо в личном кабинете.',
    color: 'blue',
  },
  {
    icon: Globe,
    title: 'Брендовые шаблоны',
    desc: 'Сохраняй цвета, шрифты и стиль бренда. Все новые карточки — в одном стиле автоматически.',
    color: 'indigo',
  },
  {
    icon: Users,
    title: 'Командная работа',
    desc: 'Добавляй сотрудников, делай совместные правки, храните архив проектов вместе.',
    color: 'pink',
  },
  {
    icon: Clock,
    title: 'История генераций',
    desc: 'Все созданные карточки хранятся в облаке. Скачай любую в любое время.',
    color: 'amber',
  },
  {
    icon: TrendingUp,
    title: 'A/B тестирование',
    desc: 'Создавай варианты одной карточки в разных стилях и тестируй, что конвертирует лучше.',
    color: 'emerald',
  },
];

const iconColorMap: Record<string, string> = {
  amber: 'bg-amber-500/10 text-amber-400',
  violet: 'bg-violet-500/10 text-violet-400',
  blue: 'bg-blue-500/10 text-blue-400',
  pink: 'bg-pink-500/10 text-pink-400',
  emerald: 'bg-emerald-500/10 text-emerald-400',
  orange: 'bg-orange-500/10 text-orange-400',
  indigo: 'bg-indigo-500/10 text-indigo-400',
};

export function FeaturesSection() {
  return (
    <section id="features" className="py-24 relative overflow-hidden">
      <div className="glow-orb w-[400px] h-[400px] bg-violet-600/8 top-1/4 -left-20" />
      <div className="glow-orb w-[300px] h-[300px] bg-pink-600/6 bottom-1/4 -right-20" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 relative z-10">
        <div className="text-center mb-16">
          <Badge variant="purple" className="mb-4">Возможности</Badge>
          <h2 className="text-4xl sm:text-5xl font-bold tracking-tight mb-4">
            Всё что нужно для{' '}
            <span className="gradient-text">роста продаж</span>
          </h2>
          <p className="text-lg text-[#8888AA] max-w-xl mx-auto">
            Профессиональный инструмент, который работает за вас
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
          {features.map((feat) => {
            const Icon = feat.icon;
            return (
              <div
                key={feat.title}
                className="card-glass card-glow-hover rounded-xl p-5 border border-[#1E1E2D] transition-all duration-300"
              >
                <div className={`w-10 h-10 rounded-xl flex items-center justify-center mb-4 ${iconColorMap[feat.color]}`}>
                  <Icon className="w-5 h-5" />
                </div>
                <h3 className="text-sm font-semibold text-white mb-1.5">{feat.title}</h3>
                <p className="text-xs text-[#7070A0] leading-relaxed">{feat.desc}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
