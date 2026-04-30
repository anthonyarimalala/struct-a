"use client";

import { motion, Variants } from "framer-motion";
import {
  FileText,
  Search,
  PenTool,
  Send,
  ChevronDown,
} from "lucide-react";

const STEPS = [
  {
    id: 1,
    title: "Analyse",
    description: "Compréhension de votre projet",
    icon: Search,
  },
  {
    id: 2,
    title: "Cadrage",
    description: "Devis + délais",
    icon: FileText,
  },
  {
    id: 3,
    title: "Conception",
    description: "Plans + ajustements",
    icon: PenTool,
  },
  {
    id: 4,
    title: "Livraison",
    description: "Dossier complet prêt à dépôt",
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

const itemVariants: Variants = {
  hidden: { opacity: 0, y: 20 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: "easeOut" },
  },
};

export default function CommentCaMarche() {
  return (
    <main id="comment-ca-marche" className="relative min-h-screen bg-white overflow-hidden font-sans text-gray-900">
      {/* Décor discret en haut */}
      <div className="absolute top-0 left-0 w-full h-64 bg-linear-to-b from-[#F6EDE4]/40 to-transparent pointer-events-none" />

      <div className="relative max-w-5xl mx-auto py-16 px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="text-center mb-16"
        >
          <h1 className="text-4xl md:text-5xl font-bold tracking-tight text-[#0F1C2E]">
            Comment ça marche ?
          </h1>
          <p className="mt-4 text-lg text-gray-500 max-w-xl mx-auto">
            Un processus simple, transparent et 100% à distance.
          </p>
        </motion.div>

        {/* Steps – timeline horizontale */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-50px" }}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-24"
        >
          {STEPS.map((step, index) => (
            <motion.div
              key={step.id}
              variants={itemVariants}
              className="relative"
            >
              {/* Ligne de connexion (masquée sur mobile, visible sur desktop entre les cartes) */}
              {index < STEPS.length - 1 && (
                <div className="hidden lg:block absolute top-1/4 left-full w-full h-px bg-[#C6A96B]/30 -translate-y-1/2 z-0" />
              )}

              {/* Carte de l'étape */}
              <div className="relative z-10 bg-white border border-gray-100 rounded-2xl p-6 shadow-sm hover:shadow-md hover:-translate-y-1 transition-all duration-300 h-full flex flex-col items-center text-center">
                {/* Numéro + icône */}
                <div className="relative mb-4">
                  <div className="w-14 h-14 rounded-full bg-[#F6EDE4] flex items-center justify-center">
                    <step.icon className="w-6 h-6 text-[#0F1C2E]" />
                  </div>
                  <div className="absolute -top-2 -right-2 w-6 h-6 rounded-full bg-[#C6A96B] text-white text-xs font-bold flex items-center justify-center">
                    {step.id}
                  </div>
                </div>

                {/* Titre */}
                <h3 className="font-semibold text-gray-900 text-lg mb-2">
                  {step.title}
                </h3>

                {/* Description */}
                <p className="text-gray-500 text-sm leading-relaxed">
                  {step.description}
                </p>
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Mention dépôt en mairie */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="text-center mb-24"
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-[#F6EDE4] rounded-full">
            <span className="text-sm text-gray-700">
              Dépôt en mairie à votre initiative
            </span>
          </div>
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
                  {/* <ChevronDown className="w-5 h-5 text-[#de1f24] mt-0.5 shrink-0" /> */}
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