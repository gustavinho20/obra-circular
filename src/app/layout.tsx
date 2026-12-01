import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Obra Circular",
  description:
    "Do desperdício à oportunidade. Reutilização de materiais de construção em Coxim-MS.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="pt-BR"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
     <head>
  {/* Material Symbols recomenda display=block para evitar texto no lugar dos ícones. */}
  {/* eslint-disable-next-line @next/next/no-page-custom-font, @next/next/google-font-display */}
  <link
    rel="stylesheet"
    href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined&display=block"
  />
</head>

      <body className="min-h-full flex flex-col">
        {children}

        {/* Aviso global da versão demonstrativa */}
        <aside className="fixed bottom-4 right-4 left-4 sm:left-auto sm:max-w-sm z-40 bg-amber-50 border border-amber-300 rounded-xl shadow-lg p-4">
          <div className="flex items-start gap-3">
            <span
              aria-hidden="true"
              className="material-symbols-outlined text-amber-700"
            >
              info
            </span>

            <div>
              <p className="text-sm font-bold text-amber-900">
                Versão demonstrativa
              </p>

              <p className="text-xs font-semibold text-amber-800">
                Hackathon UFMS 2026.2
              </p>

              <p className="text-xs text-amber-800 mt-1">
                Esta plataforma contém anúncios e indicadores
                simulados para fins de demonstração.
              </p>
            </div>
          </div>
        </aside>
      </body>
    </html>
  );
}