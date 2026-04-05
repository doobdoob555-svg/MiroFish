import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "CardAI — AI-генератор карточек товаров для маркетплейсов",
  description: "Создавайте продающие карточки товаров для Wildberries и Ozon с инфографикой за 30 секунд. AI-дизайн 7 стилей. Без дизайнера.",
  keywords: "карточки товаров, wildberries, ozon, инфографика, AI дизайн, генератор карточек",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ru" className="h-full">
      <body className="min-h-full flex flex-col bg-[#08080C] text-[#F8F8FC]">
        {children}
      </body>
    </html>
  );
}
