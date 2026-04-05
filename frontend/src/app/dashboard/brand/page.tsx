'use client';
import { DashboardHeader } from '@/components/dashboard/DashboardHeader';
import { Upload, Plus, Check } from 'lucide-react';

const accentColors = [
  '#8B5CF6', '#6366F1', '#EC4899', '#EF4444',
  '#F97316', '#EAB308', '#22C55E', '#06B6D4',
];

const fonts = ['Inter', 'Montserrat', 'Unbounded', 'Raleway', 'Roboto'];

export default function BrandPage() {
  return (
    <>
      <DashboardHeader title="Бренд-настройки" subtitle="Настройте визуальный стиль вашего бренда" />

      <div className="flex-1 overflow-y-auto p-6 scrollbar-thin">
        <div className="max-w-2xl space-y-6">
          {/* Logo */}
          <Section title="Логотип и название">
            <div className="flex items-center gap-4">
              <div className="w-20 h-20 rounded-2xl bg-[#0E0E1A] border-2 border-dashed border-[#2A2A40] flex flex-col items-center justify-center cursor-pointer hover:border-violet-500/50 transition-colors">
                <Upload className="w-5 h-5 text-[#5050780] text-[#505078] mb-1" />
                <span className="text-[9px] text-[#404060]">Загрузить</span>
              </div>
              <div className="flex-1 space-y-2">
                <div>
                  <label className="text-xs text-[#7070A0] mb-1 block">Название бренда</label>
                  <input
                    type="text"
                    placeholder="Мой бренд"
                    className="w-full bg-[#0E0E1A] border border-[#1E1E2D] rounded-xl px-3 py-2 text-sm text-[#D0D0E8] outline-none focus:border-violet-500/40 transition-colors"
                  />
                </div>
                <div>
                  <label className="text-xs text-[#7070A0] mb-1 block">Слоган (опционально)</label>
                  <input
                    type="text"
                    placeholder="Ваш слоган"
                    className="w-full bg-[#0E0E1A] border border-[#1E1E2D] rounded-xl px-3 py-2 text-sm text-[#D0D0E8] outline-none focus:border-violet-500/40 transition-colors"
                  />
                </div>
              </div>
            </div>
          </Section>

          {/* Colors */}
          <Section title="Цвета бренда">
            <div className="space-y-4">
              <div>
                <label className="text-xs text-[#7070A0] mb-2 block">Основной цвет</label>
                <div className="flex items-center gap-2">
                  {accentColors.map((c) => (
                    <button
                      key={c}
                      className="w-8 h-8 rounded-full transition-transform hover:scale-110 relative"
                      style={{ backgroundColor: c }}
                    >
                      {c === '#8B5CF6' && (
                        <div className="absolute inset-0 rounded-full ring-2 ring-white ring-offset-2 ring-offset-[#08080C] flex items-center justify-center">
                          <Check className="w-3 h-3 text-white" strokeWidth={3} />
                        </div>
                      )}
                    </button>
                  ))}
                  <div className="w-8 h-8 rounded-full bg-[#1A1A2A] border border-[#2A2A40] flex items-center justify-center cursor-pointer hover:border-violet-500/30 transition-colors">
                    <Plus className="w-3.5 h-3.5 text-[#6060A0]" />
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                {[
                  { label: 'Основной цвет', value: '#8B5CF6' },
                  { label: 'Дополнительный', value: '#6366F1' },
                  { label: 'Акцент', value: '#EC4899' },
                  { label: 'Фон карточки', value: '#08080C' },
                ].map((c) => (
                  <div key={c.label}>
                    <label className="text-xs text-[#7070A0] mb-1 block">{c.label}</label>
                    <div className="flex items-center gap-2 bg-[#0E0E1A] border border-[#1E1E2D] rounded-xl px-3 py-2">
                      <div className="w-5 h-5 rounded-md flex-shrink-0" style={{ backgroundColor: c.value }} />
                      <input
                        type="text"
                        defaultValue={c.value}
                        className="flex-1 bg-transparent text-sm text-[#D0D0E8] outline-none font-mono"
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </Section>

          {/* Typography */}
          <Section title="Типографика">
            <div className="grid grid-cols-2 gap-3">
              {[
                { label: 'Заголовочный шрифт', fonts },
                { label: 'Основной шрифт', fonts },
              ].map((f) => (
                <div key={f.label}>
                  <label className="text-xs text-[#7070A0] mb-1 block">{f.label}</label>
                  <select className="w-full bg-[#0E0E1A] border border-[#1E1E2D] rounded-xl px-3 py-2 text-sm text-[#D0D0E8] outline-none focus:border-violet-500/40 transition-colors">
                    {f.fonts.map((font) => (
                      <option key={font}>{font}</option>
                    ))}
                  </select>
                </div>
              ))}
            </div>
          </Section>

          {/* Brand voice */}
          <Section title="Фирменные фразы и CTA">
            <div className="space-y-3">
              <div>
                <label className="text-xs text-[#7070A0] mb-1 block">CTA по умолчанию</label>
                <input
                  type="text"
                  defaultValue="Купить сейчас"
                  className="w-full bg-[#0E0E1A] border border-[#1E1E2D] rounded-xl px-3 py-2 text-sm text-[#D0D0E8] outline-none focus:border-violet-500/40 transition-colors"
                />
              </div>
              <div>
                <label className="text-xs text-[#7070A0] mb-1 block">Фирменный дисклеймер</label>
                <textarea
                  placeholder="Официальный дистрибьютор · Гарантия 2 года · Доставка по РФ"
                  rows={2}
                  className="w-full bg-[#0E0E1A] border border-[#1E1E2D] rounded-xl px-3 py-2 text-sm text-[#D0D0E8] placeholder:text-[#404060] outline-none focus:border-violet-500/40 transition-colors resize-none"
                />
              </div>
            </div>
          </Section>

          {/* Preview */}
          <div className="card-glass rounded-2xl border border-[#1E1E2D] p-5">
            <div className="text-xs text-[#6060A0] mb-3 font-medium uppercase tracking-wider">Превью бренда</div>
            <div className="h-32 rounded-xl bg-gradient-to-br from-violet-900 to-indigo-700 flex items-center justify-center relative overflow-hidden">
              <div className="text-center">
                <div className="text-white font-bold text-lg">Мой бренд</div>
                <div className="text-white/60 text-xs">Ваш слоган здесь</div>
              </div>
              <div className="absolute bottom-3 right-3 bg-violet-600 text-white text-xs font-medium px-3 py-1 rounded-lg">
                Купить сейчас
              </div>
            </div>
          </div>

          <button className="btn-primary w-full py-3 rounded-xl text-sm font-semibold text-white">
            Сохранить бренд-настройки
          </button>
        </div>
      </div>
    </>
  );
}

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="card-glass rounded-2xl border border-[#1E1E2D] p-5">
      <h3 className="text-sm font-semibold text-white mb-4">{title}</h3>
      {children}
    </div>
  );
}
