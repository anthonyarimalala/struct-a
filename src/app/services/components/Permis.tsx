"use client";

import { motion } from "framer-motion";
import { 
  Hammer, 
  Building, 
  FileCheck, 
  ClipboardList,
  Scale,
  HardHat,
  CheckCircle2,
  ArrowRight,
  Award
} from "lucide-react";
import Link from "next/link";

const PERMIS_FEATURES = [
  "Formulaire Cerfa n°13406*07",
  "Plan de situation du terrain",
  "Plan de masse coté dans le terrain",
  "Plan des façades et toitures (PC et photoréaliste)",
  "Plan en coupe",
  "Notice descriptive",
  "Insertion paysagère",
  "Étude de l'environnement (selon zone)"
];

const PRICE_TABLE = [
  { surface: "0 - 79 m²", price: "350 €" },
  { surface: "80 - 149 m²", price: "400 €" },
  { surface: "150 m² et plus", price: "Sur devis" }
];

const DELAI_INFO = [
  "Maison individuelle : 2 mois",
  "Extension > 40m² : 2 mois",
  "Avec architecte requis (>150m²) : 2 mois",
  "En zone protégée : 3 mois"
];

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5 } }
};

export default function Permis() {
  return (
    <section className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        

        {/* En-tête */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <div className="inline-flex items-center justify-center w-20 h-20 bg-[#F6EDE4] rounded-2xl shadow-lg mb-6">
            <Hammer className="w-10 h-10 text-[#de1f24]" />
          </div>
          <h2 className="text-3xl md:text-4xl font-bold text-[#130e0f] mb-4">
            Permis de Construire
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Le sésame indispensable pour vos projets d&apos;envergure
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
            <div className="bg-[#F6EDE4]/30 rounded-2xl p-8">
              <h3 className="text-2xl font-bold text-[#130e0f] mb-4">
                Un dossier complet et conforme
              </h3>
              <p className="text-gray-700 mb-6 leading-relaxed">
                Le permis de construire est obligatoire pour les constructions nouvelles 
                ou extensions de plus de 40m². Nous réalisons un dossier technique complet, 
                conforme au Code de l&apos;Urbanisme et aux spécificités de votre commune.
              </p>
              
              <div className="bg-white rounded-xl p-4 mb-6">
                <h4 className="font-semibold text-[#130e0f] mb-2">Tarifs :</h4>
                <div className="space-y-1">
                  {PRICE_TABLE.map((item, idx) => (
                    <div key={idx} className="flex justify-between text-sm">
                      <span className="text-gray-600">{item.surface}</span>
                      <span className="font-semibold text-[#130e0f]">{item.price}</span>
                    </div>
                  ))}
                </div>
              </div>

              <Link
                href="/contact"
                className="inline-flex items-center px-6 py-3 bg-[#de1f24] text-[#fdfdfd] rounded-full font-semibold hover:bg-[#de1f24]/90 transition-all transform hover:scale-105"
              >
                Demander mon permis
                <ArrowRight className="ml-2 w-4 h-4" />
              </Link>
            </div>

            <div className="bg-white rounded-2xl p-8 shadow-sm border border-[#C6A96B]/20">
              <h4 className="font-semibold text-[#130e0f] mb-4 text-lg flex items-center gap-2">
                <ClipboardList className="w-5 h-5 text-[#C6A96B]" />
                Dossier complet (4 exemplaires)
              </h4>
              <ul className="space-y-3">
                {PERMIS_FEATURES.map((feature, idx) => (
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
            <div className="bg-white rounded-2xl p-8 shadow-sm border border-[#C6A96B]/20">
              <h4 className="font-semibold text-[#130e0f] mb-4 flex items-center gap-2">
                <ClockIcon className="w-5 h-5 text-[#C6A96B]" />
                Délais d&apos;instruction
              </h4>
              <ul className="space-y-2">
                {DELAI_INFO.map((item, idx) => (
                  <li key={idx} className="flex items-center gap-2 text-gray-700">
                    <div className="w-1.5 h-1.5 bg-[#C6A96B] rounded-full" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="bg-[#F6EDE4]/30 rounded-2xl p-6">
                <Building className="w-8 h-8 text-[#de1f24] mb-3" />
                <h4 className="font-semibold text-[#130e0f] mb-1">
                  Construction neuve
                </h4>
                <p className="text-sm text-gray-600">
                  Maison individuelle, immeuble, local commercial
                </p>
              </div>
              <div className="bg-[#F6EDE4]/30 rounded-2xl p-6">
                <HardHat className="w-8 h-8 text-[#de1f24] mb-3" />
                <h4 className="font-semibold text-[#130e0f] mb-1">
                  Extension {">"} 40m²
                </h4>
                <p className="text-sm text-gray-600">
                  Agrandissement de votre habitation
                </p>
              </div>
            </div>

            <div className="bg-[#F6EDE4]/20 rounded-2xl p-6 border border-[#C6A96B]/30">
              <div className="flex items-start gap-3">
                <Scale className="w-5 h-5 text-[#C6A96B] flex-shrink-0 mt-0.5" />
                <div>
                  <h4 className="font-semibold text-[#130e0f] mb-2">
                    Cas particulier : Obligation d&apos;architecte
                  </h4>
                  <p className="text-sm text-gray-700">
                    Pour les constructions de plus de 150 m², la loi impose le recours à un 
                    architecte. Nous pouvons vous orienter vers des partenaires de confiance 
                    tout en réalisant les plans techniques.
                  </p>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-2xl p-6 border border-[#C6A96B]/20">
              <p className="text-sm text-gray-600">
                <span className="font-semibold text-[#de1f24]">📌 Conseil :</span> Le permis 
                de construire doit être affiché sur le terrain pendant toute la durée du chantier. 
                Nous vous fournissons la notice explicative complète.
              </p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

// Composant ClockIcon
function ClockIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg
      {...props}
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <circle cx="12" cy="12" r="10" />
      <polyline points="12 6 12 12 16 14" />
    </svg>
  );
}