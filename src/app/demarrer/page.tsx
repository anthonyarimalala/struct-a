import type { Metadata } from "next";
import DemarrerProjetPage from "./DemarrerProjet";

export const metadata: Metadata = {
  title: 'Devis : Permis de Construire & Déclaration Préalable | Struct-A',
  description: 'Prêt à lancer votre projet ? Remplissez notre formulaire en 2 minutes et recevez une proposition personnalisée sous 24h pour vos plans et dossiers d’urbanisme. Réponse rapide et devis sans engagement.',
  keywords: [
    'devis permis de construire',
    'devis déclaration préalable',
    'prix dossier urbanisme',
    'chiffrage projet architecture',
    'formulaire permis de construire',
    'faire ma DP en ligne',
    'Struct-A'
  ],
  openGraph: {
    title: 'Démarrez votre Projet avec Struct-A',
    description: 'Obtenez un chiffrage précis pour vos démarches d’urbanisme. Remplissez le formulaire et laissez nos experts structurer votre projet.',
    url: 'https://www.votre-domaine.fr/demarrer-mon-projet',
    siteName: 'Struct-A',
    locale: 'fr_FR',
    type: 'website',
    images: [
      {
        url: '/og-contact.jpg',
        width: 1200,
        height: 630,
        alt: 'Formulaire de demande de devis Struct-A',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Struct-A | Votre devis d’urbanisme personnalisé',
    description: 'Recevez une proposition adaptée à votre projet de construction ou extension sous 24h.',
    images: ['/og-contact.jpg'],
  },
};

export default function Page() {
  return <DemarrerProjetPage />;
}