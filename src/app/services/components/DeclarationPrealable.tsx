"use client";

import { motion } from "framer-motion";
import { 
  FileText, 
  Home, 
  Trees, 
  Car, 
  Waves,
  CheckCircle2,
  ArrowRight
} from "lucide-react";
import Link from "next/link";

const DECLARATION_FEATURES = [
  "Formulaire Cerfa n°13703*07 rempli",
  "Plan de situation du terrain",
  "Plan de masse des constructions",
  "Plan des façades et toitures",
  "Photos du terrain et de l'environnement",
  "Notice descriptive des travaux"
];

const PROJECT_TYPES = [
  {
    title: "Garage / Abri de jardin",
    description: "Construction d'annexes de moins de 20m²",
    icon: Car
  },
  {
    title: "Piscine",
    description: "Piscine de moins de 100m² de bassin",
    icon: Waves
  },
  {
    title: "Clôture",
    description: "Nouvelle clôture ou rénovation",
    icon: Trees
  },
  {
    title: "Extension < 40m²",
    description: "Agrandissement modéré de l'habitation",
    icon: Home
  }
];

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5 } }
};

export default function DeclarationPrealable() {
  return (
    <section className="py-24 bg-[#F6EDE4]/20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* En-tête */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <div className="inline-flex items-center justify-center w-20 h-20 bg-[#F6EDE4] rounded-2xl shadow-lg mb-6">
            <FileText className="w-10 h-10 text-[#de1f24]" />
          </div>
          <h2 className="text-3xl md:text-4xl font-bold text-[#130e0f] mb-4">
            Déclaration Préalable
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            La solution idéale pour vos petits travaux sans permis de construire
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Colonne gauche */}
          <motion.div
            variants={itemVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="space-y-6"
          >
            <div className="bg-white rounded-2xl p-8 shadow-sm border border-[#C6A96B]/20">
              <h3 className="text-2xl font-bold text-[#130e0f] mb-4">
                Une autorisation simplifiée
              </h3>
              <p className="text-gray-700 mb-6 leading-relaxed">
                La déclaration préalable est nécessaire pour les travaux modifiant l&apos;aspect 
                extérieur d&apos;un bâtiment ou créant une petite construction. Nous vous assistons 
                dans la constitution d&apos;un dossier complet et conforme.
              </p>
              <div className="bg-[#F6EDE4]/30 rounded-xl p-4 mb-6">
                <p className="text-sm text-gray-600">
                  📋 Délai d&apos;instruction : 1 mois
                </p>
                <p className="text-sm text-gray-600">
                  💰 Tarif : 350€ (0-39m²)
                </p>
              </div>
              <Link
                href="/contact"
                className="inline-flex items-center px-6 py-3 bg-[#de1f24] text-[#fdfdfd] rounded-full font-semibold hover:bg-[#de1f24]/90 transition-all transform hover:scale-105"
              >
                Faire ma déclaration
                <ArrowRight className="ml-2 w-4 h-4" />
              </Link>
            </div>

            <div className="bg-white rounded-2xl p-8 shadow-sm border border-[#C6A96B]/20">
              <h4 className="font-semibold text-[#130e0f] mb-4 text-lg">
                Dossier complet (4 exemplaires)
              </h4>
              <ul className="space-y-3">
                {DECLARATION_FEATURES.map((feature, idx) => (
                  <li key={idx} className="flex items-start gap-2 text-gray-700">
                    <CheckCircle2 className="w-5 h-5 text-[#C6A96B] mt-0.5 flex-shrink-0" />
                    {feature}
                  </li>
                ))}
              </ul>
            </div>
          </motion.div>

          {/* Colonne droite */}
          <motion.div
            variants={itemVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="space-y-6"
          >
            <h3 className="text-xl font-bold text-[#130e0f] mb-4">
              Projets concernés
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {PROJECT_TYPES.map((project, idx) => (
                <div
                  key={idx}
                  className="bg-white border border-[#C6A96B]/20 rounded-xl p-4 hover:shadow-md transition-shadow"
                >
                  <div className="w-10 h-10 bg-[#F6EDE4] rounded-lg flex items-center justify-center mb-3">
                    <project.icon className="w-5 h-5 text-[#de1f24]" />
                  </div>
                  <h4 className="font-semibold text-[#130e0f] mb-1">
                    {project.title}
                  </h4>
                  <p className="text-sm text-gray-600">
                    {project.description}
                  </p>
                </div>
              ))}
            </div>

            <div className="bg-[#F6EDE4]/30 rounded-2xl p-6 border border-[#C6A96B]/30">
              <h4 className="font-semibold text-[#130e0f] mb-3">
                ⚠️ À savoir
              </h4>
              <ul className="space-y-2 text-sm text-gray-700">
                <li>• Délai de rétractation de 15 jours après le dépôt</li>
                <li>• Le délai d&apos;instruction peut être prolongé si le projet est en secteurs protégés</li>
                <li>• Le silence de l&apos;administration vaut accord après 1 mois</li>
              </ul>
            </div>

            <div className="bg-white rounded-2xl p-6 border border-[#C6A96B]/20">
              <p className="text-sm text-gray-600">
                <span className="font-semibold text-[#de1f24]">📌 Conseil :</span> Avant tout projet, 
                nous vous conseillons de vérifier le Plan Local d&apos;Urbanisme (PLU) de votre commune 
                pour confirmer que votre projet relève bien de la déclaration préalable.
              </p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}