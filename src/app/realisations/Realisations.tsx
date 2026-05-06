"use client";

import { useState } from "react";
import { motion, AnimatePresence, Variants } from "framer-motion";
import Image from "next/image";
import {
  Box,
  PenTool,
  FileCheck,
  Building2,
} from "lucide-react";

// --------------------------------------------------
// Services mis en avant
// --------------------------------------------------
const SERVICES = [
  {
    id: 1,
    service: "Modélisation 3D",
    example: "Maison contemporaine",
    description:
      "Visualisation réaliste de votre futur habitat : volumes, matériaux, lumière naturelle. Un projet de villa à Nice modélisé avant dépôt du permis.",
    image: "",
    alt: "Aperçu 3D d'une maison contemporaine",
    icon: Box,
  },
  {
    id: 2,
    service: "Conception de plan",
    example: "Plan d’aménagement intérieur",
    description:
      "Plans d’architecte détaillés pour une rénovation complète (cloisonnement, circulations, éclairage) d’un loft à Nantes.",
    image: "",
    alt: "Plan d'étage d'un loft",
    icon: PenTool,
  },
  {
    id: 3,
    service: "Déclaration préalable",
    example: "Extension en ossature bois",
    description:
      "Dossier DP complet pour une extension de 45 m² à Lyon. Notice paysagère, plans de masse et façades, formulaires Cerfa.",
    image: "",
    alt: "Plan d'une extension bois",
    icon: FileCheck,
  },
  {
    id: 4,
    service: "Permis de construire",
    example: "Construction neuve 150 m²",
    description:
      "Montage et suivi du permis pour une maison individuelle à Bordeaux. Conformité PLU, insertion graphique, gestion des délais.",
    image: "",
    alt: "Pièce graphique d'un permis de construire",
    icon: Building2,
  },
];

const FILTERS = [
  "Tous",
  "Modélisation 3D",
  "Conception de plan",
  "Déclaration préalable",
  "Permis de construire",
];

// Animation des cartes
const cardVariants: Variants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: "easeOut" } },
  exit: { opacity: 0, y: -10, transition: { duration: 0.2 } },
};

const containerVariants: Variants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.1,
    },
  },
};

export default function RealisationsPage() {
  const [activeFilter, setActiveFilter] = useState("Tous");

  // Filtrage des services
  const filteredServices =
    activeFilter === "Tous"
      ? SERVICES
      : SERVICES.filter((s) => s.service === activeFilter);

  return (
    <main className="relative min-h-screen bg-white overflow-hidden font-sans text-gray-900">
      {/* Fond subtil en haut */}
      <div className="absolute top-0 left-0 w-full h-64 bg-linear-to-b from-[#F6EDE4]/30 to-transparent pointer-events-none" />

      <div className="relative max-w-6xl mx-auto py-16 px-4 sm:px-6 lg:px-8">
        {/* En-tête */}
        <motion.div
          initial={{ opacity: 0, y: -8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="text-center mb-12"
        >
          <h1 className="text-4xl md:text-5xl font-bold tracking-tight text-[#0F1C2E]">
            Nos services
          </h1>
          <p className="mt-4 text-lg text-gray-500 max-w-xl mx-auto">
            De la conception 3D au permis de construire, nous vous accompagnons à
            chaque étape de votre projet.
          </p>
        </motion.div>

        {/* Barre de filtrage */}
        <div className="flex flex-wrap justify-center gap-3 mb-12">
          {FILTERS.map((filter) => (
            <button
              key={filter}
              onClick={() => setActiveFilter(filter)}
              className={`px-5 py-2 text-sm font-medium rounded-full border transition-all duration-300 ${
                activeFilter === filter
                  ? "bg-[#0F1C2E] text-white border-[#0F1C2E] shadow-md"
                  : "bg-white text-[#0F1C2E] border-gray-200 hover:bg-[#F6EDE4] hover:border-[#C6A96B]/30"
              }`}
            >
              {filter}
            </button>
          ))}
        </div>

        {/* Grille des services avec animation de filtrage */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeFilter} // Nouvelle clé pour rejouer l'animation d'entrée
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-2 gap-6"
            initial="hidden"
            animate="visible"
            variants={containerVariants}
          >
            {filteredServices.map((item) => {
              const IconComponent = item.icon;
              return (
                <motion.div
                  key={item.id}
                  variants={cardVariants}
                  exit="exit"
                  layout
                  className="group bg-white border border-gray-100 rounded-2xl overflow-hidden shadow-sm hover:shadow-lg hover:-translate-y-1 transition-all duration-300 flex flex-col sm:flex-row"
                >
                  {/* Image ou icône placeholder */}
                  <div className="relative w-full sm:w-1/3 h-48 sm:h-auto overflow-hidden bg-[#F6EDE4] flex items-center justify-center">
                    {item.image ? (
                      <Image
                        src={item.image}
                        alt={item.alt}
                        fill
                        className="object-cover transition-transform duration-500 group-hover:scale-105"
                        sizes="(max-width: 640px) 100vw, 50vw"
                      />
                    ) : (
                      <IconComponent className="w-16 h-16 text-[#C6A96B]/60 transition-colors group-hover:text-[#C6A96B]" />
                    )}
                    <div className="absolute inset-0 bg-[#0F1C2E]/0 group-hover:bg-[#0F1C2E]/5 transition-colors duration-300 pointer-events-none" />
                  </div>

                  {/* Contenu */}
                  <div className="p-5 sm:w-2/3 flex flex-col justify-center">
                    <span className="inline-block mb-2 px-3 py-1 text-xs font-medium rounded-full bg-[#F6EDE4] text-[#0F1C2E] self-start">
                      {item.service}
                    </span>
                    <h3 className="text-lg font-semibold text-[#0F1C2E] mb-2">
                      {item.example}
                    </h3>
                    <p className="text-sm text-gray-500 leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                </motion.div>
              );
            })}
          </motion.div>
        </AnimatePresence>

        {/* Message si aucun service ne correspond (sécurité) */}
        {filteredServices.length === 0 && (
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-center text-gray-500 mt-10"
          >
            Aucun service trouvé pour ce filtre.
          </motion.p>
        )}

        {/* Appel à l'action */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="mt-20 text-center bg-linear-to-r from-[#F6EDE4]/50 to-[#F6EDE4]/30 rounded-3xl p-8 md:p-12 border border-[#F6EDE4]"
        >
          <h2 className="text-2xl md:text-3xl font-bold text-[#0F1C2E] mb-4">
            Vous avez un projet ?
          </h2>
          <p className="text-gray-600 mb-6 max-w-md mx-auto">
            Discutons-en pour voir comment nous pouvons vous aider à obtenir
            votre permis.
          </p>
          <a
            href="/demarrer"
            className="inline-block px-8 py-3 rounded-full bg-[#0F1C2E] text-white font-medium shadow-lg shadow-[#0F1C2E]/10 hover:bg-[#0F1C2E]/90 transition-all"
          >
            Contactez-nous
          </a>
        </motion.div>
      </div>
    </main>
  );
}