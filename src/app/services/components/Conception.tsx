"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { 
  PenTool, 
  Ruler, 
  Layout, 
  Layers, 
  ZoomIn, 
  HeartHandshake,
  ArrowRight,
  CheckCircle2
} from "lucide-react";
import Link from "next/link";

const BENEFITS = [
  { icon: Ruler, title: "Précision", desc: "Plans conformes aux normes" },
  { icon: Layout, title: "Lisibilité", desc: "Documents clairs" },
  { icon: Layers, title: "Sur mesure", desc: "Adapté à votre projet" },
  { icon: ZoomIn, title: "Visualisation", desc: "Rendu 3D inclus" }
];

const FEATURES = [
  "Plans 2D complets cotés",
  "Plan de situation et de masse",
  "Façades et toitures détaillées",
  "Modélisation 3D photoréaliste"
];

export default function Conception() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="conception" ref={ref} className="relative py-24 overflow-hidden">
      {/* Background LÉGER - comme le doré pour déclaration et bleu pour permis */}
      <div className="absolute inset-0 bg-linear-to-br from-white via-[#fef2f2] to-white" />
      <div className="absolute top-20 left-0 w-96 h-96 bg-[#de1f24]/5 rounded-full blur-3xl" />
      <div className="absolute bottom-40 right-0 w-80 h-80 bg-[#C6A96B]/5 rounded-full blur-3xl" />
      
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Badge - style cohérent avec les autres services */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          className="text-center mb-12"
        >
          <span className="inline-flex items-center gap-2 px-4 py-2 bg-[#de1f24]/10 text-[#de1f24] rounded-full text-sm font-semibold">
            <PenTool className="w-4 h-4" />
            Service 01 · Conception
          </span>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Gauche - Image/Visuel */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ delay: 0.2 }}
            className="relative order-2 lg:order-1"
          >
            <div className="relative rounded-3xl overflow-hidden shadow-2xl">
              <div className="bg-[#de1f24] p-12 text-center">
                <PenTool className="w-24 h-24 text-white/80 mx-auto mb-6" />
                <h3 className="text-3xl font-bold text-white mb-2">
                  Conception de plans
                </h3>
                <p className="text-white/80">
                  Du dessin à la réalité
                </p>
              </div>
            </div>
            
            {/* Carte flottante - version "timeline" comme permis */}
            <div className="absolute -bottom-6 -left-6 bg-white rounded-2xl p-4 shadow-xl">
              <div className="flex items-baseline gap-1">
                <span className="text-2xl font-bold text-[#de1f24]">80€</span>
                <span className="text-gray-500 text-sm">/HT</span>
              </div>
              <p className="text-xs text-gray-500">À partir de</p>
            </div>
          </motion.div>

          {/* Droite - Contenu */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ delay: 0.3 }}
            className="space-y-6 order-1 lg:order-2"
          >
            <h2 className="text-4xl md:text-5xl font-bold text-[#130e0f]">
              Des plans qui <span className="text-[#de1f24]">vous ressemblent</span>
            </h2>
            
            <p className="text-gray-600 leading-relaxed">
              Transformez vos idées en documents techniques précis. 
              Que vous construisiez ou rénoviez, bénéficiez de plans 
              professionnels parfaitement adaptés à votre projet.
            </p>

            {/* Grille bénéfices - comme les puces dans permis */}
            <div className="grid grid-cols-2 gap-4">
              {BENEFITS.map((benefit, idx) => (
                <div key={idx} className="flex items-start gap-3">
                  <div className="w-8 h-8 bg-[#de1f24]/10 rounded-lg flex items-center justify-center shrink-0">
                    <benefit.icon className="w-4 h-4 text-[#de1f24]" />
                  </div>
                  <div>
                    <div className="font-semibold text-[#130e0f] text-sm">{benefit.title}</div>
                    <div className="text-xs text-gray-500">{benefit.desc}</div>
                  </div>
                </div>
              ))}
            </div>

            {/* Features avec CheckCircle */}
            <div className="border-t border-gray-100 pt-6">
              <div className="grid grid-cols-2 gap-3 mb-6">
                {FEATURES.map((feature, idx) => (
                  <div key={idx} className="flex items-center gap-2 text-sm text-gray-600">
                    <CheckCircle2 className="w-4 h-4 text-[#de1f24]" />
                    <span>{feature}</span>
                  </div>
                ))}
              </div>
              
              <Link
                href="/contact"
                className="inline-flex items-center justify-center gap-2 w-full px-6 py-3 bg-[#de1f24] text-white rounded-xl font-semibold hover:bg-[#de1f24]/90 transition-all group"
              >
                Demander un devis
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </Link>
            </div>

            {/* Petit message d'accompagnement - comme l'alerte architecte dans permis */}
            <div className="flex items-center gap-3 p-3 bg-[#C6A96B]/10 rounded-xl">
              <HeartHandshake className="w-5 h-5 text-[#C6A96B] shrink-0" />
              <p className="text-xs text-gray-600">
                <span className="font-semibold">Projet complexe ?</span> Nous adaptons nos plans à vos contraintes techniques et budgétaires.
              </p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}