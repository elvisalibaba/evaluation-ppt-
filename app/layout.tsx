import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Présentation PNC · Contrôle des effectifs",
  description: "Présentation institutionnelle du projet de contrôle des effectifs de la PNC.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="fr">
      <body>{children}</body>
    </html>
  );
}
