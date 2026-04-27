"use client";

import { motion, Variants } from "framer-motion";
import { Check, HelpCircle } from "lucide-react";

// --------------------------------------------------
// Données des forfaits
// --------------------------------------------------
const PLANS = [
  {
    id: 1,
    name: "Modélisation 3D",
    subtitle: "Pack Visuels",
    price: "À partir de 80 €",
    description: "Visualisez votre projet avec des rendus haute définition.",
    features: [
      "Modélisation sur base de vos plans 2D",
      "Rendus photoréalistes",
    ],
    popular: false,
  },
  {
    id: 2,
    name: "Déclaration Préalable",
    subtitle: "Modifications & Extensions",
    price: "350 €", 
    description: "Idéal pour garage, piscine, clôture ou extension < 40m².",
    features: [
      "0-39m² : 350 €",
      
    ],
    popular: false,
  },
  {
    id: 3,
    name: "Permis de Construire",
    subtitle: "Maison neuve / Extension > 40m²",
    price: "350 € - 400 €",
    description: "Dossier complet pour projet jusqu'à 150 m².",
    features: [
      "0-79m² : 350 €",
      "80-149m² : 400 €",
    ],
    popular: false,
  },
];

// Forfait Sur-mesure séparé
const SUR_MESURE = {
  id: 4,
  name: "Sur-mesure",
  subtitle: "Projet complexe",
  price: "Sur devis",
  description: "Projet atypique, grande surface, ou accompagnement renforcé.",
  features: [
    "Toutes les pièces du permis",
    "Modélisation 3D",
    "Assistance administrative",
    "Suivi personnalisé",
  ],
  popular: true, // Ajout du badge populaire
};

const FAQ_TARIFS = [
  {
    q: "Que comprennent exactement les allers-retours illimités ?",
    a: "Vous pouvez demander autant de modifications que nécessaire pendant la période indiquée, sans frais supplémentaires. Nous ajustons les plans jusqu'à votre entière satisfaction.",
  },
  {
    q: "Le prix inclut-il le dépôt en mairie ?",
    a: "Non, le dépôt du dossier reste de votre responsabilité. Nous vous fournissons un dossier complet, prêt à être déposé en ligne ou au guichet de la mairie.",
  },
  {
    q: "Comment se passe le paiement ?",
    a: "Un acompte de 30% est demandé à la commande. Le solde est réglé avant la livraison finale du dossier.",
  },
];

// Animation des cartes
const cardVariants: Variants = { // Applique le type ici
  hidden: { opacity: 0, y: 20 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { 
      duration: 0.5, 
      ease: "easeOut", // Maintenant TS sait que c'est une valeur valide
      delay: i * 0.1 
    },
  }),
};

export default function TarifsPage() {
  return (
    <main className="relative min-h-screen bg-white overflow-hidden font-sans text-gray-900">
      {/* Fond discret */}
      <div className="absolute top-0 left-0 w-full h-64 bg-linear-to-b from-[#F6EDE4]/30 to-transparent pointer-events-none" />

      <div className="relative max-w-7xl mx-auto py-16 px-4 sm:px-6 lg:px-8">
        {/* En-tête */}
        <motion.div
          initial={{ opacity: 0, y: -8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="text-center mb-16"
        >
          <h1 className="text-4xl md:text-5xl font-bold tracking-tight text-[#0F1C2E]">
            Des tarifs transparents
          </h1>
          <p className="mt-4 text-lg text-gray-500 max-w-xl mx-auto">
            Des solutions adaptées à chaque projet
          </p>
        </motion.div>

        {/* Première ligne : 3 cartes */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto mb-12">
          {PLANS.map((plan, idx) => (
            <motion.div
              key={plan.id}
              custom={idx}
              variants={cardVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              className={`relative flex flex-col bg-white rounded-2xl border p-6 md:p-8 ${
                plan.popular
                  ? "border-[#C6A96B] shadow-lg shadow-[#C6A96B]/10 scale-[1.02] z-10"
                  : "border-gray-100 shadow-sm"
              }`}
            >
              {/* Badge "Populaire" */}
              {plan.popular && (
                <span className="absolute -top-3 left-1/2 -translate-x-1/2 px-4 py-1 bg-[#0F1C2E] text-white text-xs font-semibold rounded-full shadow">
                  Le plus demandé
                </span>
              )}

              {/* Nom & sous-titre */}
              <div className="mb-6">
                <h3 className="text-xl font-bold text-[#0F1C2E]">
                  {plan.name}
                </h3>
                <p className="text-sm text-gray-500 mt-1">{plan.subtitle}</p>
              </div>

              {/* Prix */}
              <div className="mb-6">
                <span className="text-4xl font-bold text-[#0F1C2E]">
                  {plan.price}
                </span>
                {plan.price !== "Sur devis" && plan.price !== "350 € - 400 €" && plan.price !== "À partir de 80 €" && (
                  <span className="text-gray-500 text-sm ml-1">HT</span>
                )}
              </div>

              {/* Description */}
              <p className="text-gray-600 text-sm mb-6 grow">
                {plan.description}
              </p>

              {/* Liste des fonctionnalités */}
              <ul className="space-y-3 mb-8">
                {plan.features.map((feat, i) => (
                  <li
                    key={i}
                    className="flex items-start gap-2 text-sm text-gray-700"
                  >
                    <Check className="w-4 h-4 text-[#C6A96B] mt-0.5 shrink-0" />
                    {feat}
                  </li>
                ))}
              </ul>

              {/* Bouton CTA */}
              <a
                href="/contact"
                className={`mt-auto inline-block text-center px-6 py-3 rounded-full font-medium transition-all ${
                  plan.popular
                    ? "bg-[#C6A96B] text-white hover:bg-[#C6A96B]/90 shadow-md"
                    : "bg-[#F6EDE4] text-[#0F1C2E] hover:bg-[#F6EDE4]/80"
                }`}
              >
                Commande
              </a>
            </motion.div>
          ))}
        </div>

        {/* Deuxième ligne : Sur-mesure centré */}
        <div className="flex justify-center mb-20">
          <motion.div
            custom={3}
            variants={cardVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className={`relative flex flex-col bg-white rounded-2xl border p-6 md:p-8 w-full max-w-md ${
              SUR_MESURE.popular
                ? "border-[#C6A96B] shadow-lg shadow-[#C6A96B]/10"
                : "border-gray-100 shadow-sm"
            }`}
          >
            {/* Badge "Populaire" pour Sur-mesure */}
            {SUR_MESURE.popular && (
              <span className="absolute -top-3 left-1/2 -translate-x-1/2 px-4 py-1 bg-[#0F1C2E] text-white text-xs font-semibold rounded-full shadow">
                Le plus demandé
              </span>
            )}

            {/* Nom & sous-titre */}
            <div className="mb-6">
              <h3 className="text-xl font-bold text-[#0F1C2E]">
                {SUR_MESURE.name}
              </h3>
              <p className="text-sm text-gray-500 mt-1">{SUR_MESURE.subtitle}</p>
            </div>

            {/* Prix */}
            <div className="mb-6">
              <span className="text-4xl font-bold text-[#0F1C2E]">
                {SUR_MESURE.price}
              </span>
            </div>

            {/* Description */}
            <p className="text-gray-600 text-sm mb-6 grow">
              {SUR_MESURE.description}
            </p>

            {/* Liste des fonctionnalités */}
            <ul className="space-y-3 mb-8">
              {SUR_MESURE.features.map((feat, i) => (
                <li
                  key={i}
                  className="flex items-start gap-2 text-sm text-gray-700"
                >
                  <Check className="w-4 h-4 text-[#C6A96B] mt-0.5 shrink-0" />
                  {feat}
                </li>
              ))}
            </ul>

            {/* Bouton CTA */}
            <a
              href="/contact"
              className={`mt-auto inline-block text-center px-6 py-3 rounded-full font-medium transition-all ${
                SUR_MESURE.popular
                  ? "bg-[#C6A96B] text-white hover:bg-[#C6A96B]/90 shadow-md"
                  : "bg-[#F6EDE4] text-[#0F1C2E] hover:bg-[#F6EDE4]/80"
              }`}
            >
              Demander un devis
            </a>
          </motion.div>
        </div>

        {/* FAQ Tarifs */}
        <motion.section
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="max-w-3xl mx-auto bg-[#F6EDE4]/30 rounded-3xl p-6 md:p-10 border border-[#F6EDE4]"
        >
          <div className="flex items-center gap-3 mb-8">
            <HelpCircle className="w-6 h-6 text-[#C6A96B]" />
            <h2 className="text-2xl font-bold text-[#0F1C2E]">
              Vos questions sur les tarifs
            </h2>
          </div>
          <div className="space-y-1">
            {FAQ_TARIFS.map((item, i) => (
              <div
                key={i}
                className="border-b border-[#C6A96B]/20 last:border-0 py-5"
              >
                <h4 className="font-semibold text-[#130e0f] mb-2">{item.q}</h4>
                <p className="text-gray-600 text-sm md:text-base leading-relaxed">
                  {item.a}
                </p>
              </div>
            ))}
          </div>
        </motion.section>
      </div>
    </main>
  );
}