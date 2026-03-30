import type { Metadata } from "next";
import { Cormorant_Garamond, Montserrat } from "next/font/google";
import Nav from "@/components/Nav";
import "./globals.css";

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["300", "400", "600"],
  style: ["normal", "italic"],
  variable: "--font-cormorant",
});

const montserrat = Montserrat({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  variable: "--font-montserrat",
});

export const metadata: Metadata = {
  title: "Armonía Medical Esthetic | By Kary Alvarez — Barranquilla & Santa Marta",
  description:
    "Clínica estética líder en Pérdida de Peso, Moldeamiento Corporal y Rejuvenecimiento Facial. Barranquilla y Santa Marta.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es" className={`${cormorant.variable} ${montserrat.variable}`}>
      <body className="antialiased">
        <Nav />
        {children}
      </body>
    </html>
  );
}
