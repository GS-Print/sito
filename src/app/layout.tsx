import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: {
    default: "GS Print — Stampa 3D e incisione laser su misura",
    template: "%s | GS Print",
  },
  description: "Laboratorio di fabbricazione digitale a Santa Giustina in Colle (PD): stampa 3D FDM multicolore, taglio e incisione laser, progettazione CAD. Chiedi un preventivo per email o su Instagram.",
  keywords: ["stampa 3d", "gs print", "preventivo 3d online", "slicing automatico", "bambu lab", "incisione laser", "padova", "makerworld"],
  authors: [{ name: "Gabriele — GS Print", url: "https://gs-print.github.io/sito/" }],
  robots: "index, follow",
};

export const viewport = {
  width: "device-width",
  initialScale: 1.0,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="it">
      <body>
        {children}
      </body>
    </html>
  );
}
