import Link from 'next/link';
import { Zap } from 'lucide-react';

const footerLinks = {
  Продукт: [
    { label: 'Возможности', href: '#features' },
    { label: 'Стили', href: '#styles' },
    { label: 'Примеры', href: '#examples' },
    { label: 'Тарифы', href: '#pricing' },
    { label: 'API', href: '/api-docs' },
  ],
  Компания: [
    { label: 'О нас', href: '/about' },
    { label: 'Блог', href: '/blog' },
    { label: 'Карьера', href: '/careers' },
    { label: 'Партнёрам', href: '/partners' },
    { label: 'Пресс-кит', href: '/press' },
  ],
  Поддержка: [
    { label: 'Документация', href: '/docs' },
    { label: 'Помощь', href: '/help' },
    { label: 'Статус системы', href: '/status' },
    { label: 'Telegram', href: '#' },
    { label: 'Связаться', href: '/contact' },
  ],
  Правовое: [
    { label: 'Условия', href: '/terms' },
    { label: 'Конфиденциальность', href: '/privacy' },
    { label: 'Cookie', href: '/cookies' },
    { label: 'Оферта', href: '/offer' },
  ],
};

export function Footer() {
  return (
    <footer className="border-t border-[#1E1E2D] bg-[#08080C]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-14">
        <div className="grid grid-cols-2 md:grid-cols-6 gap-8">
          {/* Brand */}
          <div className="col-span-2">
            <Link href="/" className="flex items-center gap-2.5 mb-4">
              <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-violet-600 to-violet-800 flex items-center justify-center">
                <Zap className="w-4 h-4 text-white" strokeWidth={2.5} />
              </div>
              <span className="text-lg font-semibold">
                Card<span className="gradient-text">AI</span>
              </span>
            </Link>
            <p className="text-sm text-[#6060A0] leading-relaxed max-w-[200px]">
              AI-платформа для создания продающих карточек товаров для маркетплейсов.
            </p>
            <div className="flex gap-3 mt-5">
              {['VK', 'TG', 'YT'].map((soc) => (
                <a
                  key={soc}
                  href="#"
                  className="w-8 h-8 rounded-lg bg-[#141420] border border-[#1E1E2D] flex items-center justify-center text-xs text-[#6060A0] hover:text-white hover:border-violet-500/30 transition-all"
                >
                  {soc}
                </a>
              ))}
            </div>
          </div>

          {/* Links */}
          {Object.entries(footerLinks).map(([category, links]) => (
            <div key={category}>
              <div className="text-xs font-semibold text-[#8080A0] uppercase tracking-wider mb-4">
                {category}
              </div>
              <ul className="space-y-2.5">
                {links.map((link) => (
                  <li key={link.label}>
                    <Link
                      href={link.href}
                      className="text-sm text-[#6060A0] hover:text-[#C0C0E0] transition-colors"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-12 pt-6 border-t border-[#1E1E2D] flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="text-xs text-[#4040600] text-[#404060]">
            © 2025 CardAI. Все права защищены. ООО «КардАИ», ИНН 7700000000
          </div>
          <div className="flex items-center gap-4 text-xs text-[#404060]">
            <span>Сделано в России 🇷🇺</span>
            <span>·</span>
            <span>Серверы в РФ</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
