// app/page.tsx
import Hero from "@/components/Hero";
import "./home.css";
import { Metadata } from "next";
import ProblemSolutionSection from "@/components/ProblemSolutionSection";

export const metadata: Metadata = {
  title: 'Struct-A | Plans Architecturaux & Dossiers d’Urbanisme (PC, DP)',
  description: 'Gagnez du temps sur vos démarches d’urbanisme. Struct-A conçoit vos plans techniques et prépare vos dossiers de Permis de Construire et Déclaration Préalable pour un dépôt en mairie sans encombre.',
  keywords: [
    'plan architectural', 
    'permis de construire', 
    'déclaration préalable', 
    'urbanisme', 
    'conception de plans', 
    'dossier mairie', 
    'Struct-A'
  ],
  authors: [{ name: 'Struct-A' }],
  openGraph: {
    title: 'Struct-A : Vos dossiers d’urbanisme prêts à l’emploi',
    description: 'De la conception technique à la préparation des dossiers PC/DP, nous sécurisons vos projets de construction. Solution rapide et conforme.',
    url: 'https://www.votre-domaine.fr', // À remplacer par votre URL réelle
    siteName: 'Struct-A',
    locale: 'fr_FR',
    type: 'website',
    images: [
      {
        url: '/og-image.jpg', // Prévoyez une image de 1200x630px
        width: 1200,
        height: 630,
        alt: 'Struct-A - Conception de plans et urbanisme',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Struct-A | Simplifiez vos démarches d’urbanisme',
    description: 'Expertise technique pour vos plans et autorisations de construire.',
    images: ['/og-image.jpg'],
  },
  robots: {
    index: true,
    follow: true,
  },
  alternates: {
    canonical: 'https://www.votre-domaine.fr',
  },
};

export default function HomePage() {
  return (
    <div className="flex flex-col">
      <Hero />
      <ProblemSolutionSection/>
      {/* <AboutSection /> */}
    </div>
  );
}
