import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import SmoothScroll from "@/components/SmoothScroll";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
  weight: ["300", "400", "500", "600", "700", "800", "900"],
});

export const metadata: Metadata = {
  title: "Alan Turing | Inteligência Artificial & Automação Empresarial",
  description:
    "Transformamos empresas com Inteligência Artificial. Automações inteligentes, agentes de IA, chatbots para WhatsApp, sites profissionais e soluções que trabalham por você 24 horas por dia.",
  keywords: [
    "inteligência artificial",
    "automação empresarial",
    "chatbot whatsapp",
    "agentes de IA",
    "desenvolvimento de sites",
    "transformação digital",
    "automação de processos",
    "Alan Turing",
  ],
  authors: [{ name: "Alan Turing" }],
  openGraph: {
    title: "Alan Turing | Inteligência Artificial & Automação Empresarial",
    description:
      "Transformamos empresas com Inteligência Artificial. Automações inteligentes, agentes de IA, chatbots para WhatsApp e sites profissionais.",
    type: "website",
    locale: "pt_BR",
    siteName: "Alan Turing",
  },
  twitter: {
    card: "summary_large_image",
    title: "Alan Turing | IA & Automação",
    description:
      "Transformamos empresas com Inteligência Artificial e Automação.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR" className={`${inter.variable} antialiased`}>
      <head>
        <meta name="theme-color" content="#050510" />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
      </head>
      <body className="min-h-screen bg-dark-900 text-foreground font-sans overflow-x-hidden">
        <SmoothScroll>
          {children}
        </SmoothScroll>
      </body>
    </html>
  );
}
