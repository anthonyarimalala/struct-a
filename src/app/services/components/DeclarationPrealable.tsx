"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { 
  FileText, 
  Home, 
  Trees, 
  Car, 
  Waves,
  Clock,
  ArrowRight,
  CheckCircle2,
  ClipboardCheck
} from "lucide-react";
import Link from "next/link";

const PROJECT_TYPES = [
  { icon: Car, name: "Garage" },
  { icon: Waves, name: "Piscine" },
  { icon: Trees, name: "Clôture" },
  { icon: Home, name: "Extension" }
];

const FEATURES = [
  "Formulaire Cerfa rempli",
  "Plan de situation et de masse",
  "Plan des façades et toitures",
  "Photos et notice descriptive"
];

export default function DeclarationPrealable() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="declaration" ref={ref} className="relative py-24 overflow-hidden">
      {/* Background avec nuance de doré */}
      <div className="absolute inset-0 bg-linear-to-br from-white via-[#fef8f0] to-white" />
      <div className="absolute top-20 left-0 w-96 h-96 bg-[#C6A96B]/5 rounded-full blur-3xl" />
      <div className="absolute bottom-40 right-0 w-80 h-80 bg-[#C6A96B]/5 rounded-full blur-3xl" />
      
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Badge */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          className="text-center mb-12"
        >
          <span className="inline-flex items-center gap-2 px-4 py-2 bg-[#C6A96B]/10 text-[#C6A96B] rounded-full text-sm font-semibold">
            <ClipboardCheck className="w-4 h-4" />
            Service 03
          </span>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Gauche - Contenu */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ delay: 0.2 }}
            className="space-y-6 order-2 lg:order-1"
          >
            <h2 className="text-4xl md:text-5xl font-bold text-[#130e0f]">
              Déclaration <span className="text-[#C6A96B]">Préalable</span>
            </h2>
            
            <p className="text-gray-600 leading-relaxed">
              La solution rapide pour vos petits travaux. Idéal pour extensions, 
              façades ou aménagements jusqu&apos;à 40m² sans permis de construire.
            </p>

            <div className="flex flex-wrap gap-2">
              {PROJECT_TYPES.map((project, idx) => (
                <div key={idx} className="flex items-center gap-2 px-3 py-1.5 bg-white rounded-lg shadow-sm">
                  <project.icon className="w-3.5 h-3.5 text-[#C6A96B]" />
                  <span className="text-sm text-gray-700">{project.name}</span>
                </div>
              ))}
            </div>

            <div className="bg-white rounded-2xl p-6 shadow-sm border border-[#C6A96B]/20">
              <div className="flex justify-between items-center mb-4">
                <span className="text-3xl font-bold text-[#C6A96B]">350€</span>
                <span className="text-sm text-gray-500">0-39m²</span>
              </div>
              
              <div className="grid grid-cols-2 gap-3 mb-6">
                {FEATURES.map((feature, idx) => (
                  <div key={idx} className="flex items-center gap-2 text-sm text-gray-600">
                    <CheckCircle2 className="w-4 h-4 text-[#C6A96B]" />
                    <span>{feature}</span>
                  </div>
                ))}
              </div>
              
              <Link
                href="/contact"
                className="inline-flex items-center justify-center gap-2 w-full px-6 py-3 bg-[#C6A96B] text-[#130e0f] rounded-xl font-semibold hover:bg-[#C6A96B]/90 transition-all group"
              >
                Constituer mon dossier
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </Link>
            </div>
          </motion.div>

          {/* Droite - Visuel */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ delay: 0.3 }}
            className="relative order-1 lg:order-2"
          >
            <div className="relative rounded-3xl overflow-hidden shadow-2xl">
              <div className="bg-[#C6A96B] p-12 text-center">
                <FileText className="w-24 h-24 text-white/80 mx-auto mb-6" />
                <h3 className="text-3xl font-bold text-white mb-2">
                  Déclaration Préalable
                </h3>
                <p className="text-white/80">
                  Délai d&apos;instruction : 1 mois
                </p>
              </div>
            </div>
            
            <div className="absolute -bottom-6 -left-6 bg-white rounded-2xl p-4 shadow-xl">
              <div className="flex items-center gap-2">
                <Clock className="w-5 h-5 text-[#C6A96B]" />
                <span className="text-sm font-medium">Silence vaut accord</span>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}