"use client";

import { motion } from "framer-motion";
import { Check, HelpCircle } from "lucide-react";

// --------------------------------------------------
// Données des forfaits
// --------------------------------------------------
const PLANS = [
  {
    id: 1,
    name: "Essentiel",
    subtitle: "Déclaration préalable",
    price: "390 €",
    description: "Idéal pour une extension, un garage ou un abri de jardin.",
    features: [
      "Plan de masse",
      "Plan de coupe",
      "Notice paysagère",
      "Formulaire Cerfa complété",
      "Allers-retours illimités (1 mois)",
    ],
    popular: false,
  },
  {
    id: 2,
    name: "Classique",
    subtitle: "Permis de construire",
    price: "790 €",
    description: "Pour une maison individuelle ou une surélévation classique.",
    features: [
      "Plan de masse et de coupe",
      "Plans des façades",
      "Insertion graphique",
      "Notice descriptive",
      "Formulaire Cerfa complété",
      "Allers-retours illimités (3 mois)",
    ],
    popular: true,
  },
  {
    id: 3,
    name: "Sur-mesure",
    subtitle: "Projet complexe",
    price: "Sur devis",
    description: "Projet atypique, grande surface, ou accompagnement renforcé.",
    features: [
      "Toutes les pièces du permis",
      "Étude d'ensoleillement",
      "Modélisation 3D",
      "Assistance administrative",
      "Allers-retours illimités (6 mois)",
      "Suivi personnalisé",
    ],
    popular: false,
  },
];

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
const cardVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease: "easeOut", delay: i * 0.1 },
  }),
};

export default function TarifsPage() {
  return (
    <main className="relative min-h-screen bg-white overflow-hidden font-sans text-gray-900">
      {/* Fond discret */}
      <div className="absolute top-0 left-0 w-full h-64 bg-gradient-to-b from-[#F6EDE4]/30 to-transparent pointer-events-none" />

      <div className="relative max-w-6xl mx-auto py-16 px-4 sm:px-6 lg:px-8">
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
            Mbola tsy izy ito fa style fotsiny
          </p>
        </motion.div>

        {/* Grille des forfaits */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto mb-20">
          {PLANS.map((plan, idx) => (
            <motion.div
              key={plan.id}
              custom={idx}
              // variants={cardVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              className={`relative flex flex-col bg-white rounded-2xl border p-6 md:p-8 ${
                plan.popular
                  ? "border-[#C6A96B] shadow-lg shadow-[#C6A96B]/10 scale-[1.02] md:scale-100 z-10"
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
                {plan.price !== "Sur devis" && (
                  <span className="text-gray-500 text-sm ml-1">HT</span>
                )}
              </div>

              {/* Description */}
              <p className="text-gray-600 text-sm mb-6 flex-grow">
                {plan.description}
              </p>

              {/* Liste des fonctionnalités */}
              <ul className="space-y-3 mb-8">
                {plan.features.map((feat, i) => (
                  <li
                    key={i}
                    className="flex items-start gap-2 text-sm text-gray-700"
                  >
                    <Check className="w-4 h-4 text-[#C6A96B] mt-0.5 flex-shrink-0" />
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
                {plan.price === "Sur devis" ? "Demander un devis" : "Commander"}
              </a>
            </motion.div>
          ))}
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
