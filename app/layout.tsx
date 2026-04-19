import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Skuska Trainer",
  description: "Webová aplikácia na precvičovanie otázok na skúšku",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="sk" className="h-full antialiased">
      <body className="min-h-full flex flex-col bg-white text-slate-900 transition-colors duration-300 dark:bg-slate-950 dark:text-slate-100">
        {children}
      </body>
    </html>
  );
}
