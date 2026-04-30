import HeroSection from "./components/HeroSection";
import CTASection from "./components/CTASection";
import Conception from "./components/Conception";
import DeclarationPrealable from "./components/DeclarationPrealable";
import Permis from "./components/Permis";
import Modelisation from "./components/Modelisation";
import CommentCaMarche from "./components/CommentCaMarche";

import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Permis de Construire, DP & Plans de Maison dès 150€ | Struct-A",
  description:
    "Obtenez votre permis de construire ou déclaration préalable sans stress. Plans 2D/3D, dossiers Cerfa complets et conformes au PLU. Accompagnement 100% à distance.",
  keywords: [
    "prix permis de construire",
    "dossier déclaration préalable",
    "modélisation 3d architecture",
    "conception plan maison",
    "plan de masse piscine",
    "extension maison 40m2",
    "cerfa urbanisme",
    "Struct-A",
  ],
  openGraph: {
    title: "Services & Tarifs Urbanisme : Permis de Construire et Plans 3D",
    description:
      "Des plans rigoureux et des dossiers d’urbanisme complets pour vos projets d’extension, piscine ou construction neuve. Devis gratuit en ligne.",
    url: "https://www.votre-domaine.fr/services", // À adapter
    siteName: "Struct-A",
    locale: "fr_FR",
    type: "website",
    images: [
      {
        url: "/og-services.jpg",
        width: 1200,
        height: 630,
        alt: "Tarifs et Services Struct-A - Urbanisme et Plans",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Struct-A | Vos plans et permis de construire sur mesure",
    description:
      "Dossiers prêts à dépôt dès 350€. Expertise technique et plans 3D inclus.",
    images: ["/og-services.jpg"],
  },
};

export default function ServicesPage() {
  return (
    <main className="min-h-screen bg-white">
      <HeroSection />

      <Modelisation />
      <Conception />
      <DeclarationPrealable />
      <Permis />
      <CommentCaMarche />

      <CTASection />
    </main>
  );
}
