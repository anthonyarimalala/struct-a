"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { Map, FileCheck, Home } from "lucide-react";

const STEPS = [
  {
    id: 1,
    title: "Conception & Modélisation 3D",
    duration: "Phase Avant-Projet",
    color: "bg-[#de1f24]",
    icon: Home,
    content: [
      "Étude de vos besoins et conception des plans architecturaux sur mesure",
      "Conception Avant-Projet (APS) pour valider les volumes et l'esthétique",
      "Modélisation 3D complète pour une immersion totale dans votre projet",
    ],
  },
  {
    id: 2,
    title: "Dossiers d'Urbanisme (PC / DP)",
    duration: "Conformité PLU",
    color: "bg-[#0F1C2E]",
    icon: Map,
    content: [
      "Constitution des dossiers de Permis de Construire (PC) ou Déclaration Préalable (DP)",
      "Vérification rigoureuse de la conformité aux règles d'urbanisme françaises (PLU)",
      "Gestion des modifications de façade, extensions, garages ou piscines",
    ],
  },
  {
    id: 3,
    title: "Accompagnement & Validation",
    duration: "Obtention des autorisations",
    color: "bg-[#C6A96B]",
    icon: FileCheck,
    content: [
      "Dépôt et suivi de votre dossier auprès des services instructeurs de la mairie",
      "Accompagnement personnalisé jusqu'à l'obtention de l'accord administratif",
      "Conseils techniques pour l'aménagement intérieur et les finitions",
    ],
  },
];

const StepItem = ({
  step,
  index,
}: {
  step: (typeof STEPS)[0];
  index: number;
}) => {
  const isEven = index % 2 === 0;
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <div
      ref={ref}
      className="relative flex flex-col items-center justify-center mb-24"
    >
      {/* Ligne verticale : ajustée pour ne pas dépasser au-dessus de la première étape */}
      <div
        className={`absolute w-px bg-[#C6A96B]/20 left-1/2 -translate-x-1/2 z-0 hidden md:block 
          ${index === 0 ? "top-1/2 h-1/2" : "top-0 h-full"} 
          ${index === STEPS.length - 1 ? "h-1/2" : "h-full"}`}
      />

      <div
        className={`flex flex-col md:flex-row items-center w-full max-w-6xl mx-auto ${
          isEven ? "md:flex-row" : "md:flex-row-reverse"
        }`}
      >
        <motion.div
          initial={{ opacity: 0, x: isEven ? 50 : -50 }}
          animate={isInView ? { opacity: 1, x: 0 } : {}}
          transition={{ duration: 0.7, delay: 0.3 }}
          className={`w-full md:w-[45%] text-center px-4 order-1 md:order-none ${
            isEven ? "md:text-left" : "md:text-right"
          }`}
        >
          <span
            className="text-[#C6A96B] font-bold tracking-widest uppercase text-sm"
            aria-label={`Étape ${step.id} sur ${STEPS.length}`}
          >
            Étape {step.id}
          </span>
          <h2 className="text-3xl md:text-4xl font-bold text-[#130e0f] mt-1">
            {step.duration}
          </h2>
        </motion.div>

        <div className="relative flex items-center justify-center w-20 md:w-[10%] my-8 md:my-0 order-2 md:order-none">
          <motion.div
            initial={{ scale: 0, rotate: -45 }}
            animate={isInView ? { scale: 1, rotate: 0 } : {}}
            className={`w-14 h-14 ${step.color} rounded-full flex items-center justify-center z-20 border-4 border-[#fdfdfd] shadow-lg`}
            aria-hidden="true"
          >
            <step.icon className="w-6 h-6 text-[#fdfdfd]" />
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, x: isEven ? -50 : 50 }}
          animate={isInView ? { opacity: 1, x: 0 } : {}}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="w-full md:w-[45%] z-10 px-4 order-3 md:order-none"
        >
          <article className="bg-white p-8 md:p-10 rounded-[2.5rem] shadow-2xl shadow-[#0F1C2E]/5 border border-[#F6EDE4]">
            <h3 className="text-xl md:text-2xl font-bold text-[#130e0f] mb-6">
              {step.title}
            </h3>
            <ul
              className="space-y-4"
              aria-label={`Détails de l'étape : ${step.title}`}
            >
              {step.content.map((item, i) => (
                <li
                  key={i}
                  className="text-[#0F1C2E]/80 text-sm md:text-base flex gap-3"
                >
                  <span
                    className="text-[#de1f24] font-bold shrink-0"
                    aria-hidden="true"
                  >
                    {i + 1}/
                  </span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </article>
        </motion.div>
      </div>
    </div>
  );
};

export default function CommentCaMarchePage() {
  return (
    <main
      className="min-h-screen bg-[#fdfdfd] relative overflow-hidden"
      itemScope
      itemType="https://schema.org/WebPage"
    >
      {/* Header Section */}
      <section className="relative bg-[#0F1C2E] pt-24 pb-44 md:pb-60">
        <div className="max-w-7xl mx-auto px-4 relative z-10 text-center">
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-5xl md:text-7xl font-bold text-[#fdfdfd] mb-6"
            itemProp="headline"
          >
            Comment ça marche{" "}
            <span className="text-[#de1f24]" aria-hidden="true">
              ?
            </span>
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-[#fdfdfd]/70 text-lg md:text-xl max-w-2xl mx-auto"
            itemProp="description"
          >
            De la conception 3D à l&apos;obtention de votre permis, nous gérons
            chaque étape de votre projet architectural.
          </motion.p>
        </div>

        {/* Courbe SVG (Vague) */}
        <div
          className="absolute bottom-0 left-0 w-full overflow-hidden leading-[0] transform rotate-180"
          aria-hidden="true"
        >
          <svg
            viewBox="0 0 1200 120"
            preserveAspectRatio="none"
            className="relative block w-[calc(100%+1.3px)] h-[80px] md:h-[150px]"
          >
            <path
              d="M321.39,56.44c58-10.79,114.16-30.13,172-41.86,82.39-16.72,168.19-17.73,250.45-.39C823.78,31,906.67,72,985.66,92.83c70.05,18.48,146.53,26.09,214.34,3V0H0V27.35A600.21,600.21,0,0,0,321.39,56.44Z"
              fill="#fdfdfd"
            />
          </svg>
        </div>
      </section>

      {/* Steps Section - Commençant après la courbe */}
      <section
        className="max-w-7xl mx-auto px-4 relative z-20"
        aria-label="Les 3 étapes de notre processus"
      >
        {/* Suppression de la marge négative et ajout d'un padding-top pour l'espace */}
        <div className="relative pt-16 md:pt-24">
          {STEPS.map((step, idx) => (
            <StepItem key={step.id} step={step} index={idx} />
          ))}
        </div>
      </section>

      {/* Décoration de fond */}
      <div
        className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[1200px] h-[1200px] bg-[#F6EDE4]/30 rounded-full -z-10 opacity-60"
        aria-hidden="true"
      />
    </main>
  );
}
