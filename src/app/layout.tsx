import type { Metadata } from "next";
import { Inter, Outfit } from "next/font/google";
import { I18nProvider } from "@/components/providers/I18nProvider";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const outfit = Outfit({
  variable: "--font-outfit",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "LeanOn — Apoio Mútuo & Desabafos",
  description:
    "Uma rede social de apoio mútuo onde você pode desabafar com segurança e encontrar pessoas que realmente se importam. Anônimo, acolhedor e seguro.",
  keywords: [
    "apoio mútuo",
    "desabafo",
    "saúde mental",
    "rede social",
    "acolhimento",
    "suporte emocional",
  ],
  authors: [{ name: "LeanOn" }],
  openGraph: {
    title: "LeanOn — Apoio Mútuo & Desabafos",
    description:
      "Desabafe com segurança. Encontre apoio real de pessoas que entendem.",
    type: "website",
    locale: "pt_BR",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="pt-BR"
      className={`${inter.variable} ${outfit.variable} h-full antialiased`}
    >
      <head>
        <meta name="theme-color" content="#0F0E17" />
      </head>
      <body className="min-h-full flex flex-col bg-[var(--bg-primary)] text-[var(--text-primary)]">
        <I18nProvider>
          {children}
        </I18nProvider>
      </body>
    </html>
  );
}
