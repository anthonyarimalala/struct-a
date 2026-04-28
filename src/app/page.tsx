// app/page.tsx
import "./home.css";
import {
  ArrowRight,
  CheckCircle,
  FileText,
  Clock,
  Building2,
} from "lucide-react";
import Link from "next/link";
import Image from "next/image";
import { Metadata } from "next";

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
      {/* --- HERO (Full-Screen) avec positionnement & présentation uniquement --- */}
      <section className="relative h-screen w-full overflow-hidden">
        {/* Image d'arrière-plan (inchangée) */}
        <div className="absolute inset-0 -z-10">
          <Image
            src="/struct-a/hero/hero.png"
            alt="Projet architectural moderne"
            fill
            priority
            fetchPriority="high"
            className="object-cover object-center transition-opacity duration-300"
            sizes="100vw"
          />
        </div>

        {/* Overlay sombre */}
        <div className="absolute inset-0 bg-[#130e0f]/60 z-0"></div>

        {/* Contenu du Hero */}
        <div className="relative z-10 h-full flex items-center">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
            <div className="max-w-3xl animate-fade-in-up">
              {/* Titre principal modernisé */}
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-light tracking-tight leading-tight text-white mb-6">
                <span className="block">Concevez, validez, construisez :</span>
                <span className="block font-semibold text-[#F6EDE4] mt-2">
                  l&apos;architecture simplifiée.
                </span>
              </h1>

              {/* Sous-titre épuré */}
              <p className="text-lg sm:text-xl text-[#F6EDE4]/90 font-light mb-8 max-w-xl">
                Cabinet spécialisé dans la conception et les démarches
                d&apos;urbanisme
              </p>

              {/* Liste avec icônes discrètes */}
              <ul className="space-y-4 text-base sm:text-lg text-[#F6EDE4] mb-10">
                <li className="flex items-center gap-3">
                  <CheckCircle className="w-5 h-5 text-[#C6A96B] shrink-0" />
                  Plans architecturaux sur mesure
                </li>
                <li className="flex items-center gap-3">
                  <CheckCircle className="w-5 h-5 text-[#C6A96B] shrink-0" />
                  Dossiers DP et Permis de Construire
                </li>
                <li className="flex items-center gap-3">
                  <CheckCircle className="w-5 h-5 text-[#C6A96B] shrink-0" />
                  Accompagnement administratif complet
                </li>
              </ul>

              {/* Bouton CTA minimaliste */}
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 px-6 py-3 border border-[#C6A96B] text-[#F6EDE4] hover:bg-[#C6A96B]/10 transition-colors duration-300 rounded-sm text-sm uppercase tracking-wider font-medium"
              >
                Découvrir nos services
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </div>

        {/* Flèche de scroll */}
        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 z-20 animate-bounce hidden md:block">
          <ArrowRight className="w-6 h-6 text-white/70 rotate-90" />
        </div>
      </section>

      {/* --- SECTION QUI SOMMES-NOUS ? (fond blanc) --- */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12 animate-fade-in-up">
            <h2 className="text-3xl md:text-4xl font-bold text-[#130e0f] mb-4 flex items-center justify-center gap-3">
              <Building2 className="w-8 h-8 text-[#de1f24]" />
              Qui sommes-nous ?
            </h2>
            <div className="w-20 h-1 bg-[#de1f24] mx-auto"></div>
          </div>

          <div className="grid gap-12 items-start animate-fade-in-up animation-delay-200">
            <div className="space-y-6 text-[#130e0f]">
              <p className="text-lg leading-relaxed">
                <span className="font-bold text-[#de1f24]">STRUCT-A</span> est
                une société spécialisée dans la conception de plans
                architecturaux, la constitution de dossiers administratifs
                d&apos;urbanisme et l&apos;accompagnement complet pour
                l&apos;obtention des autorisations.
              </p>
              <p className="text-lg leading-relaxed">
                Notre équipe technique dispose d&apos;une solide expérience dans
                tous types de bâtiments et travaux publics. Les compétences
                techniques, le savoir-faire opérationnel ainsi que les
                références acquises constituent aujourd&apos;hui le socle
                d&apos;expertise de STRUCT-A.
              </p>
            </div>
          </div>

          {/* --- NOUVEAU BLOC : Simplifiez vos démarches --- */}
          <div className="mt-16 animate-fade-in-up animation-delay-400">
            <div className="bg-linear-to-br from-[#F6EDE4] to-white rounded-2xl shadow-xl border border-[#C6A96B]/20 p-6 md:p-10">
              <div className="text-center mb-8">
                <h3 className="text-2xl md:text-3xl font-bold text-[#130e0f]">
                  Simplifiez vos démarches administratives et architecturales
                </h3>
                <p className="text-[#130e0f]/70 mt-3 max-w-2xl mx-auto text-lg">
                  Que vous soyez un particulier, un investisseur ou un
                  auto-constructeur, nous accélérons vos projets de rénovation
                  et d&apos;agrandissement.
                </p>
              </div>

              <div className="grid md:grid-cols-2 gap-6">
                {/* Carte Urbanisme */}
                <div className="group bg-white rounded-xl p-6 shadow-md hover:shadow-lg transition-all duration-300 border border-[#C6A96B]/10 hover:border-[#C6A96B]/40">
                  <div className="flex items-center gap-3 mb-4">
                    <div className="p-2 bg-[#de1f24]/10 rounded-lg group-hover:bg-[#de1f24]/20 transition-colors">
                      <FileText className="w-6 h-6 text-[#de1f24]" />
                    </div>
                    <h4 className="text-xl font-semibold text-[#130e0f]">
                      Urbanisme
                    </h4>
                  </div>
                  <p className="text-[#130e0f]/80 leading-relaxed">
                    Dossiers DP & Permis de Construire – Constitution et suivi
                    complet.
                  </p>
                  <div className="mt-4 flex items-center text-[#de1f24] text-sm font-medium">
                    <span>Conformité garantie</span>
                    <ArrowRight className="w-4 h-4 ml-1 group-hover:translate-x-1 transition-transform" />
                  </div>
                </div>

                {/* Carte Conception */}
                <div className="group bg-white rounded-xl p-6 shadow-md hover:shadow-lg transition-all duration-300 border border-[#C6A96B]/10 hover:border-[#C6A96B]/40">
                  <div className="flex items-center gap-3 mb-4">
                    <div className="p-2 bg-[#de1f24]/10 rounded-lg group-hover:bg-[#de1f24]/20 transition-colors">
                      <Building2 className="w-6 h-6 text-[#de1f24]" />
                    </div>
                    <h4 className="text-xl font-semibold text-[#130e0f]">
                      Conception
                    </h4>
                  </div>
                  <p className="text-[#130e0f]/80 leading-relaxed">
                    Modélisation architecturale haute précision – Plans 2D & 3D
                    sur mesure.
                  </p>
                  <div className="mt-4 flex items-center text-[#de1f24] text-sm font-medium">
                    <span>Sur devis personnalisé</span>
                    <ArrowRight className="w-4 h-4 ml-1 group-hover:translate-x-1 transition-transform" />
                  </div>
                </div>
              </div>

              {/* Ligne de séparation ou mini-CTA (optionnel mais moderne) */}
              <div className="mt-8 text-center text-sm text-[#130e0f]/50 border-t border-[#C6A96B]/20 pt-6">
                <span className="inline-flex items-center gap-1">
                  <CheckCircle className="w-4 h-4 text-[#C6A96B]" />
                  Accompagnement personnalisé
                </span>
                <span className="mx-2">•</span>
                <span className="inline-flex items-center gap-1">
                  <Clock className="w-4 h-4 text-[#C6A96B]" />
                  Délais maîtrisés
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
