import type { Metadata } from "next";
import { Cormorant_Garamond, Nunito } from "next/font/google";
import "./globals.css";
import FloatingWhatsApp from "@/components/FloatingWhatsApp";
import { config } from "@/lib/config";
import { LanguageProvider } from "@/contexts/LanguageContext";

const cormorant = Cormorant_Garamond({
  variable: "--font-headline",
  subsets: ["latin"],
  weight: ["400", "600"],
  display: "swap",
});

const nunito = Nunito({
  variable: "--font-body",
  subsets: ["latin"],
  weight: ["400", "600"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Abuela Rosa – Consultas espirituales desde el corazón",
  description: `Consultas espirituales: ciega de nacimiento, lo siente todo. ${config.yearsExperience} años de experiencia. María gestiona las citas. Intentamos responder en las primeras 24 horas. Escriba por WhatsApp.`,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es" className={`${cormorant.variable} ${nunito.variable}`} suppressHydrationWarning>
      <body className="min-h-screen font-body antialiased [font-family:var(--font-body)]">
        <LanguageProvider>
          {children}
          <FloatingWhatsApp />
        </LanguageProvider>
      </body>
    </html>
  );
}
