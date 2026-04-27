"use client";

import { motion, Variants } from "framer-motion";
import {
  FileText,
  Search,
  PenTool,
  CheckCircle,
  Send,
  ChevronDown,
} from "lucide-react";

const STEPS = [
  {
    id: 1,
    title: "Vous nous envoyez vos documents",
    description: "Réception du cadastre, photos, descriptif",
    icon: FileText,
  },
  {
    id: 2,
    title: "Nous analysons votre PLU",
    description: "Vérification des règles de la commune concernée",
    icon: Search,
  },
  {
    id: 3,
    title: "Nous réalisons vos plans",
    description: "APS, plans de masse, coupes, façades",
    icon: PenTool,
  },
  {
    id: 4,
    title: "Vous validez et demandez des corrections",
    description: "Allers-retours inclus dans le forfait",
    icon: CheckCircle,
  },
  {
    id: 5,
    title: "Vous recevez votre dossier complet",
    description: "Prêt à déposer en mairie ou en ligne",
    icon: Send,
  },
];

const FAQ = [
  {
    q: "Faut-il obligatoirement un architecte pour déposer un permis de construire ?",
    a: "Non, en dessous de 150 m² de surface de plancher, un particulier peut déposer seul (art. L431-3 du Code de l'urbanisme).",
  },
  {
    q: "Votre dossier est-il accepté en mairie ?",
    a: "Oui. Nous produisons les pièces graphiques et écrites requises par le formulaire Cerfa. Le dépôt du dossier et la responsabilité légale restent à la charge du client.",
  },
  {
    q: "Que se passe-t-il si la mairie demande des modifications ?",
    a: "Les révisions nécessaires sont incluses dans le forfait (allers-retours illimités pendant 3 mois après livraison du dossier).",
  },
];

// Variants pour l’animation en cascade
const containerVariants = {
  hidden: {},
  show: {
    transition: {
      staggerChildren: 0.15,
    },
  },
};

const itemVariants : Variants = {
  hidden: { opacity: 0, y: 20 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: "easeOut" },
  },
};

export default function CommentCaMarchePage() {
  return (
    <main className="relative min-h-screen bg-white overflow-hidden font-sans text-gray-900">
      {/* Décor discret en haut */}
      <div className="absolute top-0 left-0 w-full h-64 bg-linear-to-b from-[#F6EDE4]/40 to-transparent pointer-events-none" />

      <div className="relative max-w-4xl mx-auto py-16 px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="text-center mb-20"
        >
          <h1 className="text-4xl md:text-5xl font-bold tracking-tight text-[#0F1C2E]">
            Comment ça marche ?
          </h1>
          <p className="mt-4 text-lg text-gray-500 max-w-xl mx-auto">
            Un processus clair, transparent et 100% à distance.
          </p>
        </motion.div>

        {/* Steps – timeline vertical */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-50px" }}
          className="relative space-y-10 md:space-y-14 mb-24"
        >
          {/* Ligne verticale */}
          <div className="absolute left-5 md:left-6 top-3 bottom-3 w-px bg-[#C6A96B]/30" />

          {STEPS.map((step) => (
            <motion.div
              key={step.id}
              variants={itemVariants}
              className="relative flex items-start gap-6 md:gap-10"
            >
              {/* Cercle numéroté */}
              <div className="relative z-10 shrink-0 w-10 h-10 md:w-12 md:h-12 rounded-full bg-white border-2 border-[#C6A96B] flex items-center justify-center shadow-sm">
                <span className="text-[#C6A96B] font-bold text-sm md:text-base">
                  {step.id}
                </span>
              </div>

              {/* Carte de l'étape */}
              <div className="flex-1 bg-white border border-gray-100 rounded-2xl p-5 md:p-6 shadow-sm hover:shadow-md hover:-translate-y-0.5 transition-all duration-300">
                <div className="flex flex-col md:flex-row md:items-center gap-3 md:gap-6">
                  {/* Icône & titre */}
                  <div className="flex items-center gap-3 flex-1">
                    <div className="p-2 rounded-xl bg-[#F6EDE4]">
                      <step.icon className="w-5 h-5 text-[#0F1C2E]" />
                    </div>
                    <h3 className="font-semibold text-gray-900 text-base md:text-lg">
                      {step.title}
                    </h3>
                  </div>

                  {/* Séparateur vertical (desktop) */}
                  <div className="hidden md:block h-8 w-px bg-[#C6A96B]/30" />

                  {/* Description */}
                  <p className="text-gray-500 text-sm leading-relaxed md:w-2/5 md:text-right">
                    {step.description}
                  </p>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* FAQ améliorée */}
        <section className="bg-linear-to-br from-[#F6EDE4]/50 to-[#F6EDE4]/30 rounded-3xl p-6 md:p-10 border border-[#F6EDE4]">
          <h2 className="text-2xl md:text-3xl font-bold text-[#0F1C2E] mb-8">
            Questions légales fréquentes
          </h2>
          <div className="space-y-1">
            {FAQ.map((item, i) => (
              <div
                key={i}
                className="border-b border-[#C6A96B]/20 last:border-0 py-5"
              >
                <div className="flex items-start gap-3">
                  <ChevronDown className="w-5 h-5 text-[#de1f24] mt-0.5 shrink-0" />
                  <div>
                    <h4 className="font-semibold text-[#130e0f] mb-2">
                      {item.q}
                    </h4>
                    <p className="text-gray-600 text-sm md:text-base leading-relaxed">
                      {item.a}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>
      </div>
    </main>
  );
}