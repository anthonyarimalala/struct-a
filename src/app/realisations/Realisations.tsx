"use client";

import { motion, Variants } from "framer-motion";
import Image from "next/image";
import { MapPin, Ruler, ImageIcon } from "lucide-react";

// --------------------------------------------------
// Données (images = "" pour les remplacer plus tard)
// --------------------------------------------------
const PROJECTS = [
  {
    id: 1,
    title: "Maison contemporaine",
    category: "Permis de construire",
    city: "Bordeaux",
    surface: "180 m²",
    image: "",
    alt: "Vue 3D d'une maison contemporaine",
  },
  {
    id: 2,
    title: "Extension bois",
    category: "Déclaration préalable",
    city: "Lyon",
    surface: "45 m²",
    image: "",
    alt: "Plan d'extension en ossature bois",
  },
  {
    id: 3,
    title: "Surélévation",
    category: "Permis de construire",
    city: "Paris",
    surface: "60 m²",
    image: "",
    alt: "Coupe de surélévation",
  },
  {
    id: 4,
    title: "Rénovation de grange",
    category: "Déclaration préalable",
    city: "Toulouse",
    surface: "120 m²",
    image: "",
    alt: "Plan de rénovation d'une grange",
  },
  {
    id: 5,
    title: "Villa méditerranéenne",
    category: "Permis de construire",
    city: "Nice",
    surface: "250 m²",
    image: "",
    alt: "Perspective d'une villa méditerranéenne",
  },
  {
    id: 6,
    title: "Loft industriel",
    category: "Permis de construire",
    city: "Nantes",
    surface: "95 m²",
    image: "",
    alt: "Plan d'aménagement d'un loft",
  },
];

// Animation de la carte au chargement
const cardVariants: Variants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: "easeOut" } },
};

export default function RealisationsPage() {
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
          className="text-center mb-16"
        >
          <h1 className="text-4xl md:text-5xl font-bold tracking-tight text-[#0F1C2E]">
            Nos réalisations
          </h1>
          <p className="mt-4 text-lg text-gray-500 max-w-xl mx-auto">
            Découvrez quelques-uns des projets que nous avons accompagnés.
          </p>
        </motion.div>

        {/* Grille des projets (sans filtre) */}
        <motion.div
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
          variants={{
            visible: { transition: { staggerChildren: 0.1 } },
          }}
        >
          {PROJECTS.map((project) => (
            <motion.div
              key={project.id}
              variants={cardVariants}
              className="group bg-white border border-gray-100 rounded-2xl overflow-hidden shadow-sm hover:shadow-lg hover:-translate-y-1 transition-all duration-300"
            >
              {/* Image ou placeholder */}
              <div className="relative w-full h-56 overflow-hidden">
                {project.image ? (
                  <Image
                    src={project.image}
                    alt={project.alt}
                    fill
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  />
                ) : (
                  <div className="w-full h-full bg-[#F6EDE4] flex items-center justify-center">
                    <ImageIcon className="w-12 h-12 text-[#C6A96B]/40" />
                  </div>
                )}
                {/* Overlay au survol */}
                <div className="absolute inset-0 bg-[#0F1C2E]/0 group-hover:bg-[#0F1C2E]/10 transition-colors duration-300 pointer-events-none" />
              </div>

              {/* Contenu */}
              <div className="p-5">
                <span className="inline-block mb-2 px-3 py-1 text-xs font-medium rounded-full bg-[#F6EDE4] text-[#0F1C2E]">
                  {project.category}
                </span>
                <h3 className="text-lg font-semibold text-[#0F1C2E] mb-2">
                  {project.title}
                </h3>
                <div className="flex items-center gap-4 text-sm text-gray-500">
                  <span className="flex items-center gap-1">
                    <MapPin className="w-4 h-4 text-[#C6A96B]" />
                    {project.city}
                  </span>
                  <span className="flex items-center gap-1">
                    <Ruler className="w-4 h-4 text-[#C6A96B]" />
                    {project.surface}
                  </span>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Message si jamais aucun projet (garde-fou) */}
        {PROJECTS.length === 0 && (
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-center text-gray-500 mt-10"
          >
            Aucune réalisation pour le moment.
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
            href="/contact"
            className="inline-block px-8 py-3 rounded-full bg-[#0F1C2E] text-white font-medium shadow-lg shadow-[#0F1C2E]/10 hover:bg-[#0F1C2E]/90 transition-all"
          >
            Contactez-nous
          </a>
        </motion.div>
      </div>
    </main>
  );
}
