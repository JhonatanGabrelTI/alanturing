import type { Metadata } from "next";
import { Inter, Manrope } from "next/font/google";
import "./globals.css";
import SmoothScroll from "@/components/SmoothScroll";

// Vamos usar Manrope para um visual mais premium e tech
const sansFont = Manrope({
  variable: "--font-inter", // mantendo a variavel para nao quebrar onde ja for usada
  subsets: ["latin"],
  display: "swap",
  weight: ["300", "400", "500", "600", "700", "800"],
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
    <html lang="pt-BR" className={`${sansFont.variable} antialiased`}>
      <head>
        <meta name="theme-color" content="#050816" />
        <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css" />
      </head>
      <body className="min-h-screen bg-[#050816] text-white font-sans overflow-x-hidden">
        <SmoothScroll>
          {children}
        </SmoothScroll>
      </body>
    </html>
  );
}
