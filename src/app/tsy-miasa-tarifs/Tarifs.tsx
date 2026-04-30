"use client";

import { motion } from "framer-motion";
import { Check, HelpCircle, ArrowRight } from "lucide-react";

// On regroupe tout pour une gestion de layout plus flexible
const ALL_PLANS = [
  { id: 1, name: "Modélisation 3D", subtitle: "Pack Visuels", price: "80 €", suffix: "min.", description: "Visualisez votre projet avec des rendus haute définition.", features: ["Modélisation base 2D", "Rendus photoréalistes"], popular: false },
  { id: 5, name: "Conception de plan", subtitle: "Avant-projet", price: "150 €", suffix: "min.", description: "Réalisation de vos plans d'aménagement et de distribution.", features: ["Plans d'état des lieux", "Plans de conception", "Optimisation d'espace"], popular: false },
  { id: 2, name: "Déclaration Préalable", subtitle: "Modifications & Extensions", price: "350 €", suffix: "", description: "Idéal pour garage, piscine, clôture ou extension < 40m².", features: ["Projets de 0 à 39m²", "Dossier complet mairie"], popular: false },
  { id: 3, name: "Permis de Construire", subtitle: "Maison / Extension > 40m²", price: "350 €", suffix: "min.", description: "Dossier complet pour projet jusqu'à 150 m².", features: ["0-79m² : 350 €", "80-149m² : 400 €"], popular: false },
  { id: 4, name: "Sur-mesure", subtitle: "Projet complexe", price: "Sur devis", suffix: "", description: "Projet atypique, grande surface, ou accompagnement renforcé.", features: ["Toutes pièces du permis", "Modélisation 3D", "Assistance admin", "Suivi personnalisé"], popular: true },
];

export default function TarifsPage() {
  return (
    <main className="relative min-h-screen bg-white font-sans text-gray-900 pb-20">
      {/* Background subtil - Amélioration du dégradé */}
      <div className="absolute top-0 left-0 w-full h-125 bg-linear-to-b from-[#F6EDE4]/40 to-white pointer-events-none" />

      <div className="relative max-w-7xl mx-auto pt-20 px-6">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-20"
        >
          <span className="text-[#C6A96B] font-semibold tracking-widest uppercase text-sm">Nos Tarifs</span>
          <h1 className="text-5xl md:text-6xl font-bold tracking-tight text-[#0F1C2E] mt-4">
            Investissez dans votre projet
          </h1>
          <p className="mt-6 text-lg text-gray-500 max-w-2xl mx-auto leading-relaxed">
            Une structure de prix claire, sans frais cachés, pour donner vie à vos ambitions architecturales.
          </p>
        </motion.div>

        {/* Grille unifiée - Utilisation de grid-cols-5 sur desktop ou auto-fit */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
          {ALL_PLANS.map((plan, idx) => (
            <motion.div
            key={plan.id}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: idx * 0.1 }}
            // EFFET DE SURVOL ADOUCI
            whileHover={{ y: -4 }} 
            className={`relative flex flex-col bg-white rounded-3xl border p-8 transition-all ${
              plan.popular 
                ? "border-[#C6A96B] shadow-md hover:shadow-xl hover:shadow-[#C6A96B]/10" 
                : "border-gray-100 shadow-sm hover:shadow-lg hover:border-gray-200"
            }`}
          >
              {plan.popular && (
                <div className="absolute -top-4 left-1/2 -translate-x-1/2 px-4 py-1 bg-[#C6A96B] text-white text-xs font-bold rounded-full uppercase tracking-wider">
                  Le plus complet
                </div>
              )}

              <div className="mb-8">
                <h3 className="text-2xl font-bold text-[#0F1C2E]">{plan.name}</h3>
                <p className="text-[#C6A96B] font-medium text-sm mt-1">{plan.subtitle}</p>
              </div>

              <div className="mb-6 flex items-baseline gap-1">
                <span className="text-4xl font-bold text-[#0F1C2E]">{plan.price}</span>
                <span className="text-gray-400 text-sm">{plan.suffix}</span>
              </div>

              <p className="text-gray-600 text-sm mb-8 leading-relaxed italic">{plan.description}</p>

              <ul className="space-y-4 mb-10 grow">
                {plan.features.map((feat, i) => (
                  <li key={i} className="flex items-start gap-3 text-sm text-gray-700">
                    <div className="mt-1 bg-[#F6EDE4] rounded-full p-0.5">
                        <Check className="w-3.5 h-3.5 text-[#C6A96B]" />
                    </div>
                    {feat}
                  </li>
                ))}
              </ul>

              <a
                href="/contact"
                className={`group flex items-center justify-center gap-2 w-full py-4 rounded-xl font-bold transition-all ${
                  plan.popular 
                    ? "bg-[#0F1C2E] text-white hover:bg-[#1a2d47]" 
                    : "bg-[#F6EDE4] text-[#0F1C2E] hover:bg-[#ece0d4]"
                }`}
              >
                {plan.popular ? "Demander un devis" : "Commander"}
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </a>
            </motion.div>
          ))}
        </div>

        {/* Note de bas de page */}
        <p className="text-center text-gray-400 text-sm mb-24">
          * Les tarifs peuvent varier selon la complexité technique et la zone géographique.
        </p>

        {/* FAQ - Style "Bento" plus moderne */}
        <section className="max-w-4xl mx-auto">
            <div className="flex flex-col items-center mb-12">
                <HelpCircle className="w-12 h-12 text-[#C6A96B] mb-4 opacity-50" />
                <h2 className="text-3xl font-bold text-[#0F1C2E] text-center">Questions Fréquentes</h2>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {FAQ_TARIFS.map((item, i) => (
                    <div key={i} className="p-6 rounded-2xl bg-gray-50 border border-gray-100">
                        <h4 className="font-bold text-[#0F1C2E] mb-3">{item.q}</h4>
                        <p className="text-gray-600 text-sm leading-relaxed">{item.a}</p>
                    </div>
                ))}
            </div>
        </section>
      </div>
    </main>
  );
}

const FAQ_TARIFS = [
    { q: "Accompagnement administratif ?", a: "Nous préparons l'intégralité du dossier. Vous n'avez plus qu'à le signer et l'envoyer. Nous restons disponibles en cas de demande de pièces complémentaires de la mairie." },
    { q: "Quels sont les délais ?", a: "Généralement, un dossier est prêt en 7 à 15 jours ouvrés selon la complexité de votre projet." },
    { q: "Puis-je modifier mon projet ?", a: "Oui, nous incluons des phases de révision pour que le plan final corresponde parfaitement à vos attentes." },
];