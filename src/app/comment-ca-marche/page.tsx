import type { Metadata } from "next";
import CommentCaMarchePage from "./CommentCaMarcheClient";

export const metadata: Metadata = {
  title: "Comment ça marche ? | Permis de Construire & Modélisation 3D",
  description:
    "Découvrez notre processus en 3 étapes : conception 3D sur mesure, constitution de vos dossiers d'urbanisme (PC/DP) et accompagnement jusqu'à l'obtention de votre permis de construire.",
  keywords: [
    "permis de construire",
    "déclaration préalable",
    "modélisation 3D",
    "architecte",
    "urbanisme",
    "PLU",
    "dossier permis construire",
    "extension maison",
    "plan architectural",
  ],
  authors: [{ name: "Votre Agence" }],
  creator: "Votre Agence",
  openGraph: {
    title: "Comment ça marche ? | Permis de Construire & Modélisation 3D",
    description:
      "De la conception 3D à l'obtention de votre permis, nous gérons chaque étape de votre projet architectural.",
    url: "https://votre-domaine.fr/comment-ca-marche",
    siteName: "Votre Agence",
    locale: "fr_FR",
    type: "website",
    images: [
      {
        url: "https://votre-domaine.fr/og-comment-ca-marche.jpg",
        width: 1200,
        height: 630,
        alt: "Processus en 3 étapes - Permis de construire et modélisation 3D",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Comment ça marche ? | Permis de Construire & Modélisation 3D",
    description:
      "De la conception 3D à l'obtention de votre permis, nous gérons chaque étape de votre projet architectural.",
    images: ["https://votre-domaine.fr/og-comment-ca-marche.jpg"],
  },
  alternates: {
    canonical: "https://votre-domaine.fr/comment-ca-marche",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
};

export default function Page() {
  return <CommentCaMarchePage />;
}