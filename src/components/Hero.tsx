// app/components/Hero.tsx
"use client";

import { ArrowRight, CheckCircle } from "lucide-react";
import Link from "next/link";
import Image from "next/image";

interface HeroProps {
  title?: {
    firstLine: string;
    secondLine: string;
  };
  subtitle?: string;
  ctaText?: string;
  ctaLink?: string;
  backgroundImage?: string;
  showScrollIndicator?: boolean;
}

export default function Hero({
  title = {
    firstLine: "Gagnez du temps sur vos démarches d'urbanisme.",
    secondLine: "Nous préparons,\n vous déposez."
  },
  subtitle = "Une solution rapide et fiable pour structurer votre projet.",
  ctaText = "Obtenir un devis",
  ctaLink = "/demarrer",
  backgroundImage = "/struct-a/hero/hero.png",
  showScrollIndicator = true
}: HeroProps) {
  return (
    <section className="relative h-screen w-full overflow-hidden">
      {/* Image d'arrière-plan */}
      <div className="absolute inset-0 -z-10">
        <Image
          src={backgroundImage}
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
              <span className="block">{title.firstLine}</span>
              <span className="block font-semibold text-[#F6EDE4] mt-2 whitespace-pre-line">
                {title.secondLine}
              </span>
            </h1>

            {/* Sous-titre épuré */}
            <p className="text-lg sm:text-xl text-[#F6EDE4]/90 font-light mb-8 max-w-xl">
              {subtitle}
            </p>

            {/* Liste avec icônes discrètes */}
            <ul className="space-y-4 text-base sm:text-lg text-[#F6EDE4] mb-10">
              <li className="flex items-center gap-3">
                <CheckCircle className="w-5 h-5 text-[#C6A96B] shrink-0" />
                Dossier prêt à dépôt — dépôt en mairie effectué par le client
              </li>
            </ul>

            {/* Bouton CTA minimaliste */}
            <Link
              href={ctaLink}
              className="inline-flex items-center gap-2 px-6 py-3 border border-[#C6A96B] text-[#F6EDE4] hover:bg-[#C6A96B]/10 transition-colors duration-300 rounded-sm text-sm uppercase tracking-wider font-medium"
            >
              {ctaText}
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </div>

      {/* Flèche de scroll */}
      {showScrollIndicator && (
        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 z-20 animate-bounce hidden md:block">
          <ArrowRight className="w-6 h-6 text-white/70 rotate-90" />
        </div>
      )}
    </section>
  );
}