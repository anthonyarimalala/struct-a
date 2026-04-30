import type { Metadata } from "next";
import RealisationsPage from "./Realisations";

export const metadata: Metadata = {
  title: 'Nos Réalisations : Exemples de Plans et Dossiers PC/DP | Struct-A',
  description: 'Explorez nos projets de conception architecturale : extensions de maison, piscines, modélisations 3D et dossiers de permis de construire validés en mairie.',
  keywords: [
    'exemples plans maison',
    'projets extension 40m2',
    'portfolio dessinateur bâtiment',
    'exemples rendu 3D',
    'dossier permis de construire exemple',
    'réalisations urbanisme',
    'Struct-A'
  ],
  openGraph: {
    title: 'Portfolio Struct-A | Nos Projets et Conceptions Architecturales',
    description: 'Découvrez la qualité de nos livrables : du plan technique au rendu photoréaliste.',
    url: 'https://www.votre-domaine.fr/realisations',
    siteName: 'Struct-A',
    locale: 'fr_FR',
    type: 'website',
    images: [
      {
        url: '/og-realisations.jpg', // Une image composite de vos meilleurs projets
        width: 1200,
        height: 630,
        alt: 'Galerie des réalisations de Struct-A',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Struct-A | Galerie de projets d’architecture et urbanisme',
    description: 'Visualisez notre expertise technique à travers nos dernières réalisations.',
    images: ['/og-realisations.jpg'],
  },
};

export default function Page() {
  return <RealisationsPage />;
}