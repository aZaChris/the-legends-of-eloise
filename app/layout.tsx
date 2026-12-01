import type { Metadata } from "next";
import "./globals.css";

// Importazione dei font da Google Fonts
import { Cinzel, Inter } from "next/font/google";

// Font Cinzel: Utilizzato per i titoli e gli elementi fantasy (stile Zelda)
const cinzel = Cinzel({
  subsets: ["latin"],
  variable: "--font-cinzel",
});

// Font Inter: Utilizzato per i testi leggibili e l'interfaccia base
const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

// Metadati della pagina (SEO e titolo tab del browser)
export const metadata: Metadata = {
  title: "The Legends of Eloise - Una Quest Romantica",
  description: "Un'avventura interattiva ispirata all'universo di Zelda per celebrare una storia speciale.",
};

/**
 * RootLayout: Il guscio principale dell'applicazione che carica i font e la struttura base.
 */
export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="it">
      <body
        className={`${cinzel.variable} ${inter.variable} font-sans antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
