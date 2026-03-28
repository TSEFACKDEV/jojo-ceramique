import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'JOJO CERAMIQUE - Carreaux Italiens Premium au Cameroun',
  description: 'JOJO CERAMIQUE : Votre spécialiste des carreaux italiens et espagnols à Yaoundé, Cameroun. Découvrez nos collections exclusives de CERAMICHE CESAR, RAGNO et EL MOLINO.',
  keywords: 'carreaux italiens, céramique,  Cameroun, CERAMICHE CESAR, RAGNO, EL MOLINO, carrelage premium',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="fr">
      <body className="antialiased">{children}</body>
    </html>
  );
}