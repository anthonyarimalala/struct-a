// app/page.tsx
import Hero from "@/components/Hero";
import "./home.css";
import { Metadata } from "next";
import AboutSection from "@/components/AboutSection";
import ProblemSolutionSection from "@/components/ProblemSolutionSection";

// ✅ Export metadata — uniquement possible en Server Component
export const metadata: Metadata = {
  title: "STRUCT-A | Cabinet d'architecture & urbanisme",
  description:
    "STRUCT-A vous accompagne dans vos projets de construction, rénovation et extension. Plans architecturaux, dossiers DP, permis de construire.",
  keywords: [
    "architecture",
    "urbanisme",
    "permis de construire",
    "plans architecturaux",
  ],
  openGraph: {
    title: "STRUCT-A | Cabinet d'architecture & urbanisme",
    description: "De la conception à l'obtention de vos autorisations.",
    url: "https://www.struct-a.fr",
    siteName: "STRUCT-A",
    images: [
      {
        url: "https://images.pexels.com/photos/7642124/pexels-photo-7642124.jpeg",
        width: 1200,
        height: 630,
        alt: "STRUCT-A Cabinet Architecture",
      },
    ],
    locale: "fr_FR",
    type: "website",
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
