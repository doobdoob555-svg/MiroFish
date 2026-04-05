'use client';
import { useState, useRef } from 'react';
import { DashboardHeader } from '@/components/dashboard/DashboardHeader';
import {
  Upload, X, Plus, Trash2, Wand2,
  RefreshCw, Download, Save, Edit3,
  ChevronDown, Zap, Check,
} from 'lucide-react';
import { clsx } from 'clsx';

const STYLES = [
  { id: 'bright', name: 'Яркий', gradient: 'from-orange-500 to-pink-600', desc: 'Высокий контраст' },
  { id: 'premium', name: 'Премиум', gradient: 'from-violet-800 to-indigo-600', desc: 'Дорогой тёмный' },
  { id: 'minimal', name: 'Минимализм', gradient: 'from-slate-600 to-slate-500', desc: 'Чистый, воздушный' },
  { id: 'luxury', name: 'Luxury', gradient: 'from-yellow-900 to-amber-700', desc: 'Чёрное + золото' },
  { id: 'tech', name: 'Tech', gradient: 'from-blue-900 to-cyan-700', desc: 'Технологичный' },
  { id: 'clean', name: 'Clean', gradient: 'from-rose-300 to-pink-300', desc: 'Пастельный мягкий' },
  { id: 'aggressive', name: 'Aggressive', gradient: 'from-red-700 to-orange-500', desc: 'Максимум продаж' },
];

const FORMATS = [
  { id: 'wb', label: 'Wildberries', sub: '900×1200 px', color: 'violet' },
  { id: 'ozon', label: 'Ozon', sub: '800×800 px', color: 'blue' },
  { id: 'ig_post', label: 'Instagram Post', sub: '1080×1080 px', color: 'pink' },
  { id: 'ig_story', label: 'Instagram Story', sub: '1080×1920 px', color: 'amber' },
];

interface Feature { id: number; text: string }

export default function GeneratorPage() {
  const fileRef = useRef<HTMLInputElement>(null);
  const [image, setImage] = useState<string | null>(null);
  const [dragging, setDragging] = useState(false);
  const [style, setStyle] = useState('premium');
  const [format, setFormat] = useState('wb');
  const [generating, setGenerating] = useState(false);
  const [generated, setGenerated] = useState(false);
  const [features, setFeatures] = useState<Feature[]>([
    { id: 1, text: '' },
    { id: 2, text: '' },
    { id: 3, text: '' },
  ]);
  const [formData, setFormData] = useState({
    name: '',
    price: '',
    oldPrice: '',
    discount: '',
    cta: 'Купить сейчас',
    characteristics: '',
  });

  const handleFile = (file: File) => {
    if (!file.type.startsWith('image/')) return;
    const reader = new FileReader();
    reader.onload = (e) => setImage(e.target?.result as string);
    reader.readAsDataURL(file);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setDragging(false);
    const file = e.dataTransfer.files[0];
    if (file) handleFile(file);
  };

  const addFeature = () => {
    setFeatures([...features, { id: Date.now(), text: '' }]);
  };

  const removeFeature = (id: number) => {
    setFeatures(features.filter((f) => f.id !== id));
  };

  const updateFeature = (id: number, text: string) => {
    setFeatures(features.map((f) => (f.id === id ? { ...f, text } : f)));
  };

  const handleGenerate = async () => {
    setGenerating(true);
    // Placeholder for AI generation API call
    await new Promise((r) => setTimeout(r, 2500));
    setGenerating(false);
    setGenerated(true);
  };

  const selectedStyle = STYLES.find((s) => s.id === style) || STYLES[0];
  const selectedFormat = FORMATS.find((f) => f.id === format) || FORMATS[0];

  return (
    <>
      <DashboardHeader title="Генератор карточек" subtitle="Создай продающую карточку с инфографикой" />

      <div className="flex-1 overflow-hidden flex">
        {/* Left panel — form */}
        <div className="w-[400px] flex-shrink-0 border-r border-[#1E1E2D] overflow-y-auto scrollbar-thin bg-[#09090F]">
          <div className="p-5 space-y-5">
            {/* Upload */}
            <div>
              <label className="text-xs font-semibold text-[#8080A0] uppercase tracking-wider mb-2 block">
                Фото товара
              </label>
              {image ? (
                <div className="relative rounded-xl overflow-hidden aspect-square bg-[#0E0E1A] border border-[#1E1E2D]">
                  <img src={image} alt="Product" className="w-full h-full object-cover" />
                  <button
                    onClick={() => setImage(null)}
                    className="absolute top-2 right-2 w-7 h-7 rounded-lg bg-black/60 backdrop-blur-sm flex items-center justify-center hover:bg-red-500/80 transition-colors"
                  >
                    <X className="w-3.5 h-3.5 text-white" />
                  </button>
                </div>
              ) : (
                <div
                  onDrop={handleDrop}
                  onDragOver={(e) => { e.preventDefault(); setDragging(true); }}
                  onDragLeave={() => setDragging(false)}
                  onClick={() => fileRef.current?.click()}
                  className={clsx(
                    'aspect-square rounded-xl border-2 border-dashed flex flex-col items-center justify-center cursor-pointer transition-all duration-200',
                    dragging
                      ? 'border-violet-500 bg-violet-500/5'
                      : 'border-[#2A2A40] hover:border-violet-500/50 hover:bg-violet-500/3'
                  )}
                >
                  <div className="w-12 h-12 rounded-2xl bg-violet-500/10 flex items-center justify-center mb-3">
                    <Upload className="w-6 h-6 text-violet-400" />
                  </div>
                  <div className="text-sm font-medium text-[#9090B8] mb-1">Перетащи или нажми</div>
                  <div className="text-xs text-[#5050780] text-[#505078]">PNG, JPG, WEBP · до 20 МБ</div>
                  <input ref={fileRef} type="file" accept="image/*" className="hidden" onChange={(e) => e.target.files?.[0] && handleFile(e.target.files[0])} />
                </div>
              )}
            </div>

            {/* Product name */}
            <FormField label="Название товара" required>
              <input
                type="text"
                placeholder="Умные наушники Sony WH-1000XM5"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                className="form-input"
              />
            </FormField>

            {/* Price row */}
            <div className="grid grid-cols-2 gap-3">
              <FormField label="Цена">
                <input
                  type="text"
                  placeholder="4 990 ₽"
                  value={formData.price}
                  onChange={(e) => setFormData({ ...formData, price: e.target.value })}
                  className="form-input"
                />
              </FormField>
              <FormField label="Старая цена">
                <input
                  type="text"
                  placeholder="7 490 ₽"
                  value={formData.oldPrice}
                  onChange={(e) => setFormData({ ...formData, oldPrice: e.target.value })}
                  className="form-input"
                />
              </FormField>
            </div>

            {/* Discount */}
            <FormField label="Скидка (текст)">
              <input
                type="text"
                placeholder="-33% только сегодня"
                value={formData.discount}
                onChange={(e) => setFormData({ ...formData, discount: e.target.value })}
                className="form-input"
              />
            </FormField>

            {/* Features */}
            <div>
              <label className="text-xs font-semibold text-[#8080A0] uppercase tracking-wider mb-2 block">
                Преимущества
              </label>
              <div className="space-y-2">
                {features.map((feat, i) => (
                  <div key={feat.id} className="flex items-center gap-2">
                    <div className="w-5 h-5 rounded-full bg-violet-500/10 text-violet-400 flex items-center justify-center text-[10px] font-bold flex-shrink-0">
                      {i + 1}
                    </div>
                    <input
                      type="text"
                      placeholder={`Преимущество ${i + 1}`}
                      value={feat.text}
                      onChange={(e) => updateFeature(feat.id, e.target.value)}
                      className="form-input flex-1"
                    />
                    {features.length > 1 && (
                      <button
                        onClick={() => removeFeature(feat.id)}
                        className="w-7 h-7 rounded-lg text-[#404060] hover:text-red-400 hover:bg-red-500/10 flex items-center justify-center transition-all flex-shrink-0"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    )}
                  </div>
                ))}
              </div>
              {features.length < 6 && (
                <button
                  onClick={addFeature}
                  className="mt-2 flex items-center gap-1.5 text-xs text-violet-400 hover:text-violet-300 transition-colors"
                >
                  <Plus className="w-3.5 h-3.5" /> Добавить преимущество
                </button>
              )}
            </div>

            {/* Characteristics */}
            <FormField label="Характеристики">
              <textarea
                placeholder="40 часов работы, ANC, Hi-Fi звук, Bluetooth 5.2..."
                value={formData.characteristics}
                onChange={(e) => setFormData({ ...formData, characteristics: e.target.value })}
                rows={3}
                className="form-input resize-none"
              />
            </FormField>

            {/* CTA */}
            <FormField label="CTA-кнопка">
              <div className="relative">
                <input
                  type="text"
                  value={formData.cta}
                  onChange={(e) => setFormData({ ...formData, cta: e.target.value })}
                  className="form-input pr-8"
                />
                <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-[#5050780] text-[#505078]" />
              </div>
            </FormField>

            {/* Style */}
            <div>
              <label className="text-xs font-semibold text-[#8080A0] uppercase tracking-wider mb-2 block">
                Стиль дизайна
              </label>
              <div className="grid grid-cols-4 gap-1.5">
                {STYLES.map((s) => (
                  <button
                    key={s.id}
                    onClick={() => setStyle(s.id)}
                    className={clsx(
                      'relative rounded-xl overflow-hidden aspect-square border-2 transition-all duration-150',
                      style === s.id
                        ? 'border-violet-500 shadow-lg shadow-violet-500/20'
                        : 'border-transparent hover:border-[#3A3A55]'
                    )}
                    title={s.name}
                  >
                    <div className={`w-full h-full bg-gradient-to-br ${s.gradient}`} />
                    {style === s.id && (
                      <div className="absolute inset-0 flex items-center justify-center bg-black/30">
                        <Check className="w-4 h-4 text-white" strokeWidth={3} />
                      </div>
                    )}
                    <div className="absolute bottom-0 inset-x-0 bg-black/50 py-0.5">
                      <span className="text-[8px] text-white/80 font-medium leading-none block text-center">{s.name}</span>
                    </div>
                  </button>
                ))}
              </div>
            </div>

            {/* Format */}
            <div>
              <label className="text-xs font-semibold text-[#8080A0] uppercase tracking-wider mb-2 block">
                Формат
              </label>
              <div className="grid grid-cols-2 gap-2">
                {FORMATS.map((f) => (
                  <button
                    key={f.id}
                    onClick={() => setFormat(f.id)}
                    className={clsx(
                      'px-3 py-2.5 rounded-xl border text-left transition-all duration-150',
                      format === f.id
                        ? 'border-violet-500/40 bg-violet-500/8 bg-violet-500/[0.08]'
                        : 'border-[#1E1E2D] hover:border-[#3A3A55]'
                    )}
                  >
                    <div className={`text-xs font-medium ${format === f.id ? 'text-white' : 'text-[#9090B0]'}`}>
                      {f.label}
                    </div>
                    <div className="text-[10px] text-[#5050780] text-[#505078] mt-0.5">{f.sub}</div>
                  </button>
                ))}
              </div>
            </div>

            {/* Generate button */}
            <button
              onClick={handleGenerate}
              disabled={generating}
              className={clsx(
                'w-full flex items-center justify-center gap-2.5 py-3.5 rounded-xl text-sm font-semibold text-white transition-all duration-200',
                generating
                  ? 'bg-violet-700/50 cursor-not-allowed'
                  : 'btn-primary'
              )}
            >
              {generating ? (
                <>
                  <RefreshCw className="w-4 h-4 animate-spin" />
                  Генерируем...
                </>
              ) : (
                <>
                  <Wand2 className="w-4 h-4" />
                  Сгенерировать карточку
                </>
              )}
            </button>

            {/* Token info */}
            <div className="flex items-center justify-center gap-1.5 text-xs text-[#5050780] text-[#505078]">
              <Zap className="w-3 h-3 text-violet-400" />
              <span>Будет использован 1 токен · Остаток: 178</span>
            </div>
          </div>
        </div>

        {/* Right panel — preview */}
        <div className="flex-1 overflow-y-auto scrollbar-thin bg-[#08080C] p-6">
          {!generated && !generating ? (
            <div className="h-full flex flex-col items-center justify-center text-center">
              <div className="w-20 h-20 rounded-2xl bg-[#0E0E1A] border border-[#1E1E2D] flex items-center justify-center mb-4">
                <Wand2 className="w-9 h-9 text-[#3030480] text-[#303048]" />
              </div>
              <h3 className="text-base font-semibold text-[#5050780] text-[#505078] mb-2">Здесь появятся карточки</h3>
              <p className="text-sm text-[#404060] max-w-xs">
                Заполни форму слева, выбери стиль и нажми &laquo;Сгенерировать&raquo;
              </p>
            </div>
          ) : generating ? (
            <div className="h-full flex flex-col items-center justify-center">
              <div className="relative">
                <div className="w-16 h-16 rounded-2xl bg-violet-500/10 flex items-center justify-center mb-6">
                  <Wand2 className="w-8 h-8 text-violet-400" />
                </div>
                <div className="absolute inset-0 rounded-2xl border-2 border-violet-500/30 animate-ping" />
              </div>
              <h3 className="text-base font-semibold text-[#C0C0E0] mb-2">Генерируем карточки...</h3>
              <p className="text-sm text-[#6060A0]">AI создаёт дизайн в стиле «{selectedStyle.name}»</p>
              <div className="mt-6 w-48 h-1.5 bg-[#1A1A2A] rounded-full overflow-hidden">
                <div className="h-full bg-gradient-to-r from-violet-600 to-indigo-500 rounded-full animate-pulse w-2/3" />
              </div>
            </div>
          ) : (
            <GeneratedPreview style={selectedStyle} format={selectedFormat} formData={formData} onRegenerate={handleGenerate} />
          )}
        </div>
      </div>

      <style jsx>{`
        .form-input {
          width: 100%;
          background: #0E0E1A;
          border: 1px solid #1E1E2D;
          border-radius: 10px;
          padding: 8px 12px;
          font-size: 13px;
          color: #D0D0E8;
          outline: none;
          transition: border-color 0.15s;
        }
        .form-input::placeholder {
          color: #404060;
        }
        .form-input:focus {
          border-color: rgba(139, 92, 246, 0.4);
        }
      `}</style>
    </>
  );
}

function FormField({ label, required, children }: { label: string; required?: boolean; children: React.ReactNode }) {
  return (
    <div>
      <label className="text-xs font-semibold text-[#8080A0] uppercase tracking-wider mb-2 block">
        {label}{required && <span className="text-violet-400 ml-1">*</span>}
      </label>
      {children}
    </div>
  );
}

function GeneratedPreview({
  style, format, formData, onRegenerate
}: {
  style: typeof STYLES[0];
  format: typeof FORMATS[0];
  formData: Record<string, string>;
  onRegenerate: () => void;
}) {
  const slides = [
    { label: 'Главный слайд', type: 'main' },
    { label: 'Преимущества', type: 'features' },
    { label: 'Характеристики', type: 'specs' },
    { label: 'Размерная сетка', type: 'size' },
    { label: 'Сравнение', type: 'compare' },
    { label: 'Отзывы', type: 'reviews' },
  ];

  return (
    <div className="space-y-6">
      {/* Actions bar */}
      <div className="flex items-center justify-between">
        <div>
          <h3 className="text-base font-semibold text-white">Готово — 6 слайдов</h3>
          <p className="text-xs text-[#6060A0] mt-0.5">
            Стиль: {style.name} · Формат: {format.label}
          </p>
        </div>
        <div className="flex items-center gap-2">
          <button
            onClick={onRegenerate}
            className="btn-ghost flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-medium text-[#C0C0E0]"
          >
            <RefreshCw className="w-3.5 h-3.5" /> Ещё раз
          </button>
          <button className="btn-ghost flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-medium text-[#C0C0E0]">
            <Save className="w-3.5 h-3.5" /> Сохранить
          </button>
          <button className="btn-primary flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-semibold text-white">
            <Download className="w-3.5 h-3.5" /> Скачать всё
          </button>
        </div>
      </div>

      {/* Slides grid */}
      <div className="grid grid-cols-2 lg:grid-cols-3 gap-4">
        {slides.map((slide, i) => (
          <div key={i} className="group relative">
            <div className={`relative rounded-2xl overflow-hidden border border-[#1E1E2D] bg-gradient-to-br ${style.gradient}`}
              style={{ aspectRatio: format.id === 'ig_story' ? '9/16' : format.id === 'ozon' ? '1/1' : '3/4' }}
            >
              {/* Slide content mockup */}
              <div className="absolute inset-0 p-4 flex flex-col justify-between">
                <div className="flex items-center justify-between">
                  <div className="bg-white/20 backdrop-blur-sm rounded-full px-2 py-0.5">
                    <span className="text-[9px] text-white/80 font-medium">{i + 1} / {slides.length}</span>
                  </div>
                  {i === 0 && formData.discount && (
                    <div className="bg-red-500 text-white text-[9px] font-bold px-1.5 py-0.5 rounded-md">
                      {formData.discount}
                    </div>
                  )}
                </div>

                <div className="flex-1 flex items-center justify-center py-3">
                  <div className="w-16 h-16 rounded-xl bg-white/15 border border-white/20" />
                </div>

                <div>
                  <div className="h-2 bg-white/30 rounded-full w-3/4 mb-1.5" />
                  <div className="h-1.5 bg-white/20 rounded-full w-1/2 mb-2" />
                  {i === 0 && (
                    <div className="flex items-center justify-between">
                      <div>
                        {formData.oldPrice && (
                          <div className="text-white/40 text-[9px] line-through">{formData.oldPrice}</div>
                        )}
                        <div className="text-white font-bold text-sm">{formData.price || '—'}</div>
                      </div>
                      <div className="bg-white/20 rounded-lg px-2 py-0.5">
                        <span className="text-white text-[9px] font-medium">{formData.cta}</span>
                      </div>
                    </div>
                  )}
                </div>
              </div>

              {/* Hover overlay */}
              <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-2">
                <button className="w-8 h-8 rounded-lg bg-white/10 backdrop-blur-sm flex items-center justify-center hover:bg-white/20 transition-colors">
                  <Download className="w-3.5 h-3.5 text-white" />
                </button>
                <button className="w-8 h-8 rounded-lg bg-white/10 backdrop-blur-sm flex items-center justify-center hover:bg-white/20 transition-colors">
                  <Edit3 className="w-3.5 h-3.5 text-white" />
                </button>
              </div>
            </div>

            {/* Slide label */}
            <div className="mt-2 flex items-center justify-between">
              <span className="text-xs text-[#6060A0]">{slide.label}</span>
              <button className="text-[10px] text-violet-400 hover:text-violet-300">↓ PNG</button>
            </div>
          </div>
        ))}
      </div>

      {/* Success note */}
      <div className="card-glass rounded-xl border border-emerald-500/20 bg-emerald-500/5 p-4 flex items-center gap-3">
        <div className="w-8 h-8 rounded-lg bg-emerald-500/10 flex items-center justify-center flex-shrink-0">
          <Check className="w-4 h-4 text-emerald-400" />
        </div>
        <div>
          <div className="text-sm font-medium text-[#C0C0E0]">Карточки готовы к публикации</div>
          <div className="text-xs text-[#6060A0]">Соответствуют требованиям {format.label} · 1 токен использован</div>
        </div>
        <button className="ml-auto btn-ghost px-3 py-1.5 rounded-lg text-xs font-medium text-[#C0C0E0]">
          Сохранить в проект
        </button>
      </div>
    </div>
  );
}
