'use client';
import Link from 'next/link';
import { Zap, ArrowRight, Check } from 'lucide-react';

const perks = [
  '5 бесплатных генераций сразу',
  'Без карты при регистрации',
  '7 стилей дизайна уже сегодня',
];

export default function RegisterPage() {
  return (
    <div className="min-h-screen flex items-center justify-center px-4 py-12 relative overflow-hidden">
      <div className="glow-orb w-[500px] h-[500px] bg-violet-600/12 top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2" />

      <div className="relative z-10 w-full max-w-[420px]">
        {/* Logo */}
        <div className="text-center mb-8">
          <Link href="/" className="inline-flex items-center gap-2.5 mb-6">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-violet-600 to-violet-800 flex items-center justify-center shadow-lg shadow-violet-500/25">
              <Zap className="w-5 h-5 text-white" strokeWidth={2.5} />
            </div>
            <span className="text-xl font-semibold">Card<span className="gradient-text">AI</span></span>
          </Link>
          <h1 className="text-2xl font-bold text-white mb-2">Начни бесплатно</h1>
          <p className="text-sm text-[#7070A0]">Создай аккаунт — 5 генераций в подарок</p>
        </div>

        {/* Perks */}
        <div className="flex flex-wrap items-center justify-center gap-x-4 gap-y-1 mb-6">
          {perks.map((p) => (
            <div key={p} className="flex items-center gap-1.5 text-xs text-[#8080A8]">
              <Check className="w-3 h-3 text-emerald-400" />
              {p}
            </div>
          ))}
        </div>

        <div className="card-glass card-glow rounded-2xl border border-[#1E1E2D] p-6 space-y-4">
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="text-xs text-[#7070A0] mb-1.5 block">Имя</label>
              <input type="text" placeholder="Александра" className="w-full bg-[#0E0E1A] border border-[#1E1E2D] rounded-xl px-4 py-2.5 text-sm text-[#D0D0E8] placeholder:text-[#404060] outline-none focus:border-violet-500/40 transition-colors" />
            </div>
            <div>
              <label className="text-xs text-[#7070A0] mb-1.5 block">Фамилия</label>
              <input type="text" placeholder="Иванова" className="w-full bg-[#0E0E1A] border border-[#1E1E2D] rounded-xl px-4 py-2.5 text-sm text-[#D0D0E8] placeholder:text-[#404060] outline-none focus:border-violet-500/40 transition-colors" />
            </div>
          </div>
          <div>
            <label className="text-xs text-[#7070A0] mb-1.5 block">Email</label>
            <input type="email" placeholder="you@example.ru" className="w-full bg-[#0E0E1A] border border-[#1E1E2D] rounded-xl px-4 py-2.5 text-sm text-[#D0D0E8] placeholder:text-[#404060] outline-none focus:border-violet-500/40 transition-colors" />
          </div>
          <div>
            <label className="text-xs text-[#7070A0] mb-1.5 block">Пароль</label>
            <input type="password" placeholder="Минимум 8 символов" className="w-full bg-[#0E0E1A] border border-[#1E1E2D] rounded-xl px-4 py-2.5 text-sm text-[#D0D0E8] placeholder:text-[#404060] outline-none focus:border-violet-500/40 transition-colors" />
          </div>

          <div>
            <label className="text-xs text-[#7070A0] mb-1.5 block">Я использую CardAI как</label>
            <select className="w-full bg-[#0E0E1A] border border-[#1E1E2D] rounded-xl px-4 py-2.5 text-sm text-[#D0D0E8] outline-none focus:border-violet-500/40 transition-colors">
              <option value="">Выберите роль</option>
              <option>Продавец WB / Ozon</option>
              <option>Менеджер маркетплейсов</option>
              <option>Дизайнер</option>
              <option>Агентство</option>
              <option>Другое</option>
            </select>
          </div>

          <Link
            href="/dashboard"
            className="btn-primary flex items-center justify-center gap-2 w-full py-3 rounded-xl text-sm font-semibold text-white"
          >
            Создать аккаунт и получить 5 генераций
            <ArrowRight className="w-4 h-4" />
          </Link>

          <p className="text-[10px] text-center text-[#4040600] text-[#404060]">
            Нажимая кнопку, вы соглашаетесь с{' '}
            <Link href="/terms" className="text-violet-400 hover:underline">условиями</Link>
            {' '}и{' '}
            <Link href="/privacy" className="text-violet-400 hover:underline">политикой конфиденциальности</Link>
          </p>
        </div>

        <p className="text-center text-sm text-[#6060A0] mt-5">
          Уже есть аккаунт?{' '}
          <Link href="/auth/login" className="text-violet-400 hover:text-violet-300 font-medium">
            Войти
          </Link>
        </p>
      </div>
    </div>
  );
}
