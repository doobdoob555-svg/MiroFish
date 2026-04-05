'use client';
import { Upload, Sliders, Wand2, Download } from 'lucide-react';
import { Badge } from '@/components/ui/Badge';

const steps = [
  {
    num: '01',
    icon: Upload,
    title: 'Загрузи фото товара',
    desc: 'Загружай любое фото — обычное, белый фон или уже обработанное. AI сам выделит товар и подготовит его к дизайну.',
    color: 'violet',
  },
  {
    num: '02',
    icon: Sliders,
    title: 'Заполни характеристики',
    desc: 'Введи название, преимущества, цену и скидку. Или загрузи Excel-файл — мы заполним всё автоматически.',
    color: 'indigo',
  },
  {
    num: '03',
    icon: Wand2,
    title: 'Выбери стиль и формат',
    desc: 'Выбирай из 7 стилей и нужного формата: WB, Ozon, Instagram. AI адаптирует под стандарты площадки.',
    color: 'pink',
  },
  {
    num: '04',
    icon: Download,
    title: 'Скачай и публикуй',
    desc: 'Получи готовые карточки в нужном разрешении. PNG, JPG, PDF. Разово или целой коллекцией из 8–12 слайдов.',
    color: 'emerald',
  },
];

const colorMap: Record<string, string> = {
  violet: 'bg-violet-500/10 text-violet-400 border-violet-500/20',
  indigo: 'bg-indigo-500/10 text-indigo-400 border-indigo-500/20',
  pink: 'bg-pink-500/10 text-pink-400 border-pink-500/20',
  emerald: 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20',
};

const numColorMap: Record<string, string> = {
  violet: 'text-violet-500/30',
  indigo: 'text-indigo-500/30',
  pink: 'text-pink-500/30',
  emerald: 'text-emerald-500/30',
};

export function HowItWorks() {
  return (
    <section id="how-it-works" className="py-24 relative overflow-hidden">
      <div className="glow-orb w-[400px] h-[400px] bg-violet-600/8 top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 relative z-10">
        <div className="text-center mb-16">
          <Badge variant="purple" className="mb-4">Процесс</Badge>
          <h2 className="text-4xl sm:text-5xl font-bold tracking-tight mb-4">
            4 шага до{' '}
            <span className="gradient-text">готовой карточки</span>
          </h2>
          <p className="text-lg text-[#8888AA] max-w-xl mx-auto">
            Простой процесс, который сэкономит вам часы работы с дизайнером
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {steps.map((step, i) => {
            const Icon = step.icon;
            return (
              <div
                key={step.num}
                className="relative card-glass card-glow-hover rounded-2xl p-6 border border-[#1E1E2D] transition-all duration-300"
              >
                {/* Connector line */}
                {i < steps.length - 1 && (
                  <div className="hidden lg:block absolute top-8 -right-3 w-6 h-px bg-gradient-to-r from-violet-500/20 to-transparent z-10" />
                )}

                {/* Step number */}
                <div className={`text-6xl font-black mb-4 leading-none ${numColorMap[step.color]}`}>
                  {step.num}
                </div>

                {/* Icon */}
                <div className={`w-11 h-11 rounded-xl border flex items-center justify-center mb-4 ${colorMap[step.color]}`}>
                  <Icon className="w-5 h-5" />
                </div>

                <h3 className="text-lg font-semibold mb-2 text-white">{step.title}</h3>
                <p className="text-sm text-[#7070A0] leading-relaxed">{step.desc}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
