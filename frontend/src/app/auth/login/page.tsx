'use client';
import Link from 'next/link';
import { Zap, ArrowRight } from 'lucide-react';

export default function LoginPage() {
  return (
    <div className="min-h-screen flex items-center justify-center px-4 relative overflow-hidden">
      <div className="glow-orb w-[500px] h-[500px] bg-violet-600/15 top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2" />

      <div className="relative z-10 w-full max-w-[400px]">
        {/* Logo */}
        <div className="text-center mb-8">
          <Link href="/" className="inline-flex items-center gap-2.5 mb-6">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-violet-600 to-violet-800 flex items-center justify-center shadow-lg shadow-violet-500/25">
              <Zap className="w-5 h-5 text-white" strokeWidth={2.5} />
            </div>
            <span className="text-xl font-semibold">Card<span className="gradient-text">AI</span></span>
          </Link>
          <h1 className="text-2xl font-bold text-white mb-2">С возвращением</h1>
          <p className="text-sm text-[#7070A0]">Войдите в свой аккаунт</p>
        </div>

        <div className="card-glass card-glow rounded-2xl border border-[#1E1E2D] p-6 space-y-4">
          <div>
            <label className="text-xs text-[#7070A0] mb-1.5 block">Email</label>
            <input
              type="email"
              placeholder="you@example.ru"
              className="w-full bg-[#0E0E1A] border border-[#1E1E2D] rounded-xl px-4 py-2.5 text-sm text-[#D0D0E8] placeholder:text-[#404060] outline-none focus:border-violet-500/40 transition-colors"
            />
          </div>
          <div>
            <div className="flex items-center justify-between mb-1.5">
              <label className="text-xs text-[#7070A0]">Пароль</label>
              <Link href="/auth/forgot" className="text-xs text-violet-400 hover:text-violet-300">Забыл пароль?</Link>
            </div>
            <input
              type="password"
              placeholder="••••••••"
              className="w-full bg-[#0E0E1A] border border-[#1E1E2D] rounded-xl px-4 py-2.5 text-sm text-[#D0D0E8] placeholder:text-[#404060] outline-none focus:border-violet-500/40 transition-colors"
            />
          </div>

          <Link
            href="/dashboard"
            className="btn-primary flex items-center justify-center gap-2 w-full py-3 rounded-xl text-sm font-semibold text-white"
          >
            Войти <ArrowRight className="w-4 h-4" />
          </Link>

          <div className="relative flex items-center gap-3">
            <div className="flex-1 h-px bg-[#1E1E2D]" />
            <span className="text-xs text-[#404060]">или</span>
            <div className="flex-1 h-px bg-[#1E1E2D]" />
          </div>

          {[
            { name: 'Войти через Google', bg: '#fff', color: '#111', icon: 'G' },
            { name: 'Войти через VK', bg: '#0077FF', color: '#fff', icon: 'VK' },
          ].map((soc) => (
            <button
              key={soc.name}
              className="w-full flex items-center gap-3 py-2.5 rounded-xl border border-[#1E1E2D] bg-[#0E0E1A] hover:border-[#3A3A55] transition-all text-sm text-[#C0C0E0] px-4"
            >
              <div
                className="w-6 h-6 rounded-md flex items-center justify-center text-xs font-bold flex-shrink-0"
                style={{ background: soc.bg, color: soc.color }}
              >
                {soc.icon}
              </div>
              {soc.name}
            </button>
          ))}
        </div>

        <p className="text-center text-sm text-[#6060A0] mt-5">
          Нет аккаунта?{' '}
          <Link href="/auth/register" className="text-violet-400 hover:text-violet-300 font-medium">
            Зарегистрироваться
          </Link>
        </p>
      </div>
    </div>
  );
}
