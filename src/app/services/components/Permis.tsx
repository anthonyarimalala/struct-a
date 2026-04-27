"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { 
  Hammer, 
  ClipboardList,
  Scale,
  Award,
  ArrowRight,
  CheckCircle2
} from "lucide-react";
import Link from "next/link";

const STEPS = [
  { step: "01", title: "Analyse du projet" },
  { step: "02", title: "Conception des plans" },
  { step: "03", title: "Assemblage du dossier" },
  { step: "04", title: "Dépôt en mairie" }
];

const FEATURES = [
  "Cerfa n°13406*07",
  "Plan de situation et de masse",
  "Plan des façades et coupe",
  "Notice descriptive complète",
  "Insertion paysagère"
];

export default function Permis() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });


  return (
    <section id="permis" ref={ref} className="relative py-24 overflow-hidden">
      {/* Background avec nuance de bleu nuit */}
      <div className="absolute inset-0 bg-linear-to-br from-white via-[#f0f2f5] to-white" />
      <div className="absolute top-40 right-0 w-96 h-96 bg-[#0F1C2E]/5 rounded-full blur-3xl" />
      <div className="absolute bottom-20 left-20 w-80 h-80 bg-[#C6A96B]/5 rounded-full blur-3xl" />
      
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Badge */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          className="text-center mb-12"
        >
          <span className="inline-flex items-center gap-2 px-4 py-2 bg-[#C6A96B]/10 text-[#C6A96B] rounded-full text-sm font-semibold">
            <Award className="w-4 h-4" />
            Service phare
          </span>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12">
          {/* Gauche - Visuel */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ delay: 0.2 }}
            className="relative"
          >
            <div className="relative rounded-3xl overflow-hidden shadow-2xl">
              <div className="bg-[#0F1C2E] p-12 text-center">
                <Hammer className="w-24 h-24 text-[#C6A96B] mx-auto mb-6" />
                <h3 className="text-3xl font-bold text-white mb-2">
                  Permis de Construire
                </h3>
                <p className="text-[#C6A96B]">
                  Pour projets d&apos;envergure
                </p>
              </div>
            </div>

            {/* Timeline simplifiée */}
            <div className="absolute -bottom-6 -right-6 bg-white rounded-2xl p-5 shadow-xl min-w-50">
              <div className="space-y-3">
                {STEPS.map((step, idx) => (
                  <div key={idx} className="flex items-center gap-3">
                    <div className="w-6 h-6 bg-[#0F1C2E] rounded-full flex items-center justify-center">
                      <span className="text-white text-[10px] font-bold">{step.step}</span>
                    </div>
                    <span className="text-xs text-gray-600">{step.title}</span>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Droite - Contenu */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ delay: 0.3 }}
            className="space-y-6"
          >
            <h2 className="text-4xl md:text-5xl font-bold text-[#130e0f]">
              Permis de <span className="text-[#C6A96B]">Construire</span>
            </h2>
            
            <p className="text-gray-600 leading-relaxed">
              Le sésame indispensable pour vos constructions neuves ou extensions 
              de plus de 40m². Un dossier complet et conforme au PLU.
            </p>

            <div className="grid grid-cols-2 gap-4">
              <div className="bg-[#0F1C2E] rounded-2xl p-4 text-white text-center">
                <div className="text-2xl font-bold">350€</div>
                <div className="text-xs text-[#C6A96B]">0-79 m²</div>
              </div>
              <div className="bg-[#0F1C2E]/10 rounded-2xl p-4 text-center">
                <div className="text-2xl font-bold text-[#130e0f]">400€</div>
                <div className="text-xs text-gray-500">80-149 m²</div>
              </div>
            </div>

            <div className="space-y-3">
              <h4 className="font-semibold text-[#130e0f] flex items-center gap-2">
                <ClipboardList className="w-4 h-4 text-[#C6A96B]" />
                Dossier complet
              </h4>
              <div className="grid grid-cols-2 gap-2">
                {FEATURES.map((feature, idx) => (
                  <div key={idx} className="flex items-center gap-2 text-sm text-gray-600">
                    <CheckCircle2 className="w-4 h-4 text-[#C6A96B]" />
                    <span>{feature}</span>
                  </div>
                ))}
              </div>
            </div>

            <Link
              href="/contact"
              className="inline-flex items-center justify-center gap-2 w-full px-6 py-3 bg-[#0F1C2E] text-white rounded-xl font-semibold hover:bg-[#0F1C2E]/90 transition-all group"
            >
              Demander mon permis
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </Link>

            <div className="flex items-center gap-3 p-3 bg-[#C6A96B]/10 rounded-xl">
              <Scale className="w-5 h-5 text-[#C6A96B] shrink-0" />
              <p className="text-xs text-gray-600">
                <span className="font-semibold">Projet {">"} 150m² ?</span> Obligation d&apos;architecte — 
                Nous vous accompagnons avec nos partenaires.
              </p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}