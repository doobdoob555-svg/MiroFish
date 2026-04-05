'use client';
import { DashboardHeader } from '@/components/dashboard/DashboardHeader';
import { Camera, Bell, Shield, Globe, Trash2 } from 'lucide-react';

export default function SettingsPage() {
  return (
    <>
      <DashboardHeader title="Настройки аккаунта" />

      <div className="flex-1 overflow-y-auto p-6 scrollbar-thin">
        <div className="max-w-2xl space-y-6">
          {/* Profile */}
          <SettingsSection title="Профиль" icon={Camera}>
            <div className="flex items-center gap-4 mb-5">
              <div className="relative">
                <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-violet-600 to-indigo-700 flex items-center justify-center text-xl font-bold text-white">
                  АМ
                </div>
                <button className="absolute -bottom-1 -right-1 w-6 h-6 rounded-lg bg-[#1A1A2A] border border-[#2A2A40] flex items-center justify-center hover:bg-violet-500/20 transition-colors">
                  <Camera className="w-3 h-3 text-[#8080A0]" />
                </button>
              </div>
              <div>
                <div className="text-sm font-medium text-white">Александра Михайлова</div>
                <div className="text-xs text-[#6060A0]">alex@example.ru</div>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3">
              {[
                { label: 'Имя', value: 'Александра', placeholder: 'Ваше имя' },
                { label: 'Фамилия', value: 'Михайлова', placeholder: 'Ваша фамилия' },
                { label: 'Email', value: 'alex@example.ru', placeholder: 'Email' },
                { label: 'Телефон', value: '+7 999 123-45-67', placeholder: 'Телефон' },
              ].map((f) => (
                <div key={f.label}>
                  <label className="text-xs text-[#6060A0] mb-1 block">{f.label}</label>
                  <input
                    type="text"
                    defaultValue={f.value}
                    placeholder={f.placeholder}
                    className="w-full bg-[#0E0E1A] border border-[#1E1E2D] rounded-xl px-3 py-2 text-sm text-[#D0D0E8] outline-none focus:border-violet-500/40 transition-colors"
                  />
                </div>
              ))}
            </div>

            <button className="mt-4 btn-primary px-5 py-2 rounded-xl text-sm font-medium text-white">
              Сохранить изменения
            </button>
          </SettingsSection>

          {/* Notifications */}
          <SettingsSection title="Уведомления" icon={Bell}>
            <div className="space-y-3">
              {[
                { label: 'Генерация завершена', desc: 'Когда карточки готовы к скачиванию', on: true },
                { label: 'Мало токенов', desc: 'Остаток менее 20 токенов', on: true },
                { label: 'Новости продукта', desc: 'Обновления и новые функции', on: false },
                { label: 'Маркетинговые письма', desc: 'Акции и специальные предложения', on: false },
              ].map((item) => (
                <div key={item.label} className="flex items-center justify-between">
                  <div>
                    <div className="text-sm text-[#C0C0E0]">{item.label}</div>
                    <div className="text-xs text-[#5050780] text-[#505078]">{item.desc}</div>
                  </div>
                  <button
                    className={`w-10 h-6 rounded-full transition-colors relative ${
                      item.on ? 'bg-violet-600' : 'bg-[#2A2A40]'
                    }`}
                  >
                    <div className={`absolute top-0.5 h-5 w-5 rounded-full bg-white shadow transition-all ${
                      item.on ? 'left-[calc(100%-22px)]' : 'left-0.5'
                    }`} />
                  </button>
                </div>
              ))}
            </div>
          </SettingsSection>

          {/* Security */}
          <SettingsSection title="Безопасность" icon={Shield}>
            <div className="space-y-3">
              <div>
                <label className="text-xs text-[#6060A0] mb-1 block">Текущий пароль</label>
                <input type="password" placeholder="••••••••" className="w-full bg-[#0E0E1A] border border-[#1E1E2D] rounded-xl px-3 py-2 text-sm text-[#D0D0E8] outline-none focus:border-violet-500/40 transition-colors" />
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="text-xs text-[#6060A0] mb-1 block">Новый пароль</label>
                  <input type="password" placeholder="••••••••" className="w-full bg-[#0E0E1A] border border-[#1E1E2D] rounded-xl px-3 py-2 text-sm text-[#D0D0E8] outline-none focus:border-violet-500/40 transition-colors" />
                </div>
                <div>
                  <label className="text-xs text-[#6060A0] mb-1 block">Повторить пароль</label>
                  <input type="password" placeholder="••••••••" className="w-full bg-[#0E0E1A] border border-[#1E1E2D] rounded-xl px-3 py-2 text-sm text-[#D0D0E8] outline-none focus:border-violet-500/40 transition-colors" />
                </div>
              </div>
              <button className="btn-ghost px-5 py-2 rounded-xl text-sm font-medium text-[#C0C0E0]">
                Сменить пароль
              </button>
            </div>
          </SettingsSection>

          {/* Language */}
          <SettingsSection title="Язык и регион" icon={Globe}>
            <div className="grid grid-cols-2 gap-3">
              {[
                { label: 'Язык интерфейса', value: 'Русский' },
                { label: 'Часовой пояс', value: 'UTC+3 Москва' },
              ].map((f) => (
                <div key={f.label}>
                  <label className="text-xs text-[#6060A0] mb-1 block">{f.label}</label>
                  <select className="w-full bg-[#0E0E1A] border border-[#1E1E2D] rounded-xl px-3 py-2 text-sm text-[#D0D0E8] outline-none focus:border-violet-500/40 transition-colors">
                    <option>{f.value}</option>
                  </select>
                </div>
              ))}
            </div>
          </SettingsSection>

          {/* Danger zone */}
          <div className="rounded-2xl border border-red-500/15 bg-red-500/3 p-5">
            <div className="flex items-center gap-2 mb-3">
              <Trash2 className="w-4 h-4 text-red-400" />
              <h3 className="text-sm font-semibold text-red-400">Опасная зона</h3>
            </div>
            <p className="text-xs text-[#7070A0] mb-4">
              Удаление аккаунта — необратимая операция. Все данные, карточки и проекты будут удалены навсегда.
            </p>
            <button className="px-4 py-2 rounded-xl text-sm font-medium text-red-400 border border-red-500/20 hover:bg-red-500/10 transition-colors">
              Удалить аккаунт
            </button>
          </div>
        </div>
      </div>
    </>
  );
}

function SettingsSection({ title, icon: Icon, children }: { title: string; icon: React.ElementType; children: React.ReactNode }) {
  return (
    <div className="card-glass rounded-2xl border border-[#1E1E2D] p-5">
      <div className="flex items-center gap-2 mb-5">
        <Icon className="w-4 h-4 text-[#8080A0]" />
        <h3 className="text-sm font-semibold text-white">{title}</h3>
      </div>
      {children}
    </div>
  );
}
