"use client";

import { motion } from "framer-motion";
import { 
  PenTool, 
  Ruler, 
  Layout, 
  Layers, 
  ZoomIn,
  ArrowRight,
  CheckCircle2
} from "lucide-react";
import Link from "next/link";

const CONCEPTION_FEATURES = [
  "Plans 2D complets (cotes, surfaces, légendes)",
  "Plan de situation et de masse",
  "Plan des façades et toitures",
  "Plan de coupe et détails techniques",
  "Modélisation 3D en option",
  "Modifications illimitées pendant 30 jours"
];

const CONCEPTION_BENEFICES = [
  {
    title: "Précision",
    description: "Des plans millimétrés conformes aux normes",
    icon: Ruler
  },
  {
    title: "Clarté",
    description: "Documents faciles à lire et à comprendre",
    icon: Layout
  },
  {
    title: "Personnalisation",
    description: "Adaptés à vos besoins spécifiques",
    icon: Layers
  },
  {
    title: "Visibilité",
    description: "Rendus 3D pour visualiser votre projet",
    icon: ZoomIn
  }
];

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5 } }
};

export default function Conception() {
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
            <PenTool className="w-10 h-10 text-[#de1f24]" />
          </div>
          <h2 className="text-3xl md:text-4xl font-bold text-[#130e0f] mb-4">
            Conception de plans
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Des plans professionnels et détaillés pour concrétiser votre projet architectural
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
                Des plans sur mesure
              </h3>
              <p className="text-gray-700 mb-6 leading-relaxed">
                Que vous construisiez, rénoviez ou agrandissiez, nous réalisons des plans détaillés 
                et conformes aux normes d&apos;urbanisme. Notre expertise vous garantit des documents 
                précis qui faciliteront vos démarches administratives.
              </p>
              <div className="bg-white rounded-xl p-4 mb-6">
                <p className="text-sm text-gray-600 italic">
                  ✨ À partir de 80€ HT pour la modélisation 3D
                </p>
              </div>
              <Link
                href="/contact"
                className="inline-flex items-center px-6 py-3 bg-[#de1f24] text-[#fdfdfd] rounded-full font-semibold hover:bg-[#de1f24]/90 transition-all transform hover:scale-105"
              >
                Demander un devis
                <ArrowRight className="ml-2 w-4 h-4" />
              </Link>
            </div>

            <div className="bg-[#F6EDE4]/20 rounded-2xl p-8">
              <h4 className="font-semibold text-[#130e0f] mb-4 text-lg">
                Ce que comprend la prestation :
              </h4>
              <ul className="space-y-3">
                {CONCEPTION_FEATURES.map((feature, idx) => (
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
              Pourquoi choisir nos plans ?
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {CONCEPTION_BENEFICES.map((benefice, idx) => (
                <div
                  key={idx}
                  className="bg-white border border-[#C6A96B]/20 rounded-xl p-4 hover:shadow-md transition-shadow"
                >
                  <div className="w-10 h-10 bg-[#F6EDE4] rounded-lg flex items-center justify-center mb-3">
                    <benefice.icon className="w-5 h-5 text-[#de1f24]" />
                  </div>
                  <h4 className="font-semibold text-[#130e0f] mb-1">
                    {benefice.title}
                  </h4>
                  <p className="text-sm text-gray-600">
                    {benefice.description}
                  </p>
                </div>
              ))}
            </div>

            <div className="bg-[#F6EDE4]/20 rounded-2xl p-6 border border-[#C6A96B]/30">
              <h4 className="font-semibold text-[#130e0f] mb-3">
                💡 Pour quels projets ?
              </h4>
              <ul className="space-y-2 text-gray-700">
                <li>• Maison individuelle</li>
                <li>• Extension et surélévation</li>
                <li>• Rénovation intérieure</li>
                <li>• Aménagement de combles</li>
                <li>• Création de véranda</li>
              </ul>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}