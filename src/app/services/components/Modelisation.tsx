"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import {
  Box,
  Ruler,
  Building2,
  ArrowRight,
  CheckCircle2,
  Layers,
  Zap,
  Sparkles,
} from "lucide-react";
import Link from "next/link";

const PROJECT_TYPES = [
  { icon: Building2, name: "Maison individuelle" },
  { icon: Ruler, name: "Mobilier" },
  { icon: Layers, name: "Volume" },
];

const FEATURES = [
  "Modélisation précise en 3D",
  "Textures et matériaux réalistes",
  "Rendu photoréaliste",
  "Export multi-formats (OBJ, FBX, STL)",
];

export default function Modelisation() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section
      id="modelisation"
      ref={ref}
      className="relative py-24 overflow-hidden"
    >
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
            <Box className="w-4 h-4" />
            Service 01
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
              Modélisation <span className="text-[#C6A96B]">3D</span>
            </h2>

            <p className="text-gray-600 leading-relaxed">
              Visualisez votre projet avant sa réalisation.
            </p>

            <div className="flex flex-wrap gap-2">
              {PROJECT_TYPES.map((project, idx) => (
                <div
                  key={idx}
                  className="flex items-center gap-2 px-3 py-1.5 bg-white rounded-lg shadow-sm"
                >
                  <project.icon className="w-3.5 h-3.5 text-[#C6A96B]" />
                  <span className="text-sm text-gray-700">{project.name}</span>
                </div>
              ))}
            </div>

            <div className="bg-white rounded-2xl p-6 shadow-sm border border-[#C6A96B]/20">
              <div className="flex justify-between items-center mb-4">
                <span className="text-3xl font-bold text-[#C6A96B]">
                  À partir de 80€
                </span>
                <span className="text-sm text-gray-500">selon complexité</span>
              </div>

              <div className="grid grid-cols-2 gap-3 mb-6">
                {FEATURES.map((feature, idx) => (
                  <div
                    key={idx}
                    className="flex items-center gap-2 text-sm text-gray-600"
                  >
                    <CheckCircle2 className="w-4 h-4 text-[#C6A96B]" />
                    <span>{feature}</span>
                  </div>
                ))}
              </div>

              <Link
                href="/contact"
                className="inline-flex items-center justify-center gap-2 w-full px-6 py-3 bg-[#C6A96B] text-[#130e0f] rounded-xl font-semibold hover:bg-[#C6A96B]/90 transition-all group"
              >
                Demander un devis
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
              <div className="bg-linear-to-br from-[#C6A96B] to-[#a8884f] p-12 text-center">
                <div className="relative">
                  <Box className="w-24 h-24 text-white/80 mx-auto mb-6" />
                  <Sparkles className="absolute -top-2 -right-2 w-6 h-6 text-yellow-300 animate-pulse" />
                </div>
                <h3 className="text-3xl font-bold text-white mb-2">
                  Modélisation 3D
                </h3>
                <p className="text-white/80">Rendu photoréaliste inclus</p>
              </div>
            </div>

            <div className="absolute -bottom-6 -left-6 bg-white rounded-2xl p-4 shadow-xl">
              <div className="flex items-center gap-2">
                <Zap className="w-5 h-5 text-[#C6A96B]" />
                <span className="text-sm font-medium">Délai : 5-7 jours</span>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
