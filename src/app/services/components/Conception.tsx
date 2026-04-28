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
  CheckCircle2,
} from "lucide-react";
import Link from "next/link";

const BENEFITS = [
  { icon: Ruler, title: "Précision", desc: "Plans conformes aux normes" },
  { icon: Layout, title: "Lisibilité", desc: "Documents clairs" },
  { icon: Layers, title: "Sur mesure", desc: "Adapté à votre projet" },
  { icon: ZoomIn, title: "Visualisation", desc: "Rendu 3D inclus" },
];

const FEATURES = [
  "Plans 2D complets cotés",
  "Plan de situation et de masse",
  "Façades et toitures détaillées",
];

export default function Conception() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section
      id="conception"
      ref={ref}
      className="relative py-24 overflow-hidden bg-white"
    >
      {/* Background Épuré - Harmonisé avec le style "Cabinet d'architecte" */}
      <div className="absolute inset-0 bg-[#F6EDE4]/30" />
      <div className="absolute top-20 left-0 w-96 h-96 bg-[#0F1C2E]/5 rounded-full blur-3xl" />
      <div className="absolute bottom-40 right-0 w-80 h-80 bg-[#C6A96B]/10 rounded-full blur-3xl" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Badge - Style Minimaliste Premium */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          className="text-center mb-12"
        >
          <span className="inline-flex items-center gap-2 px-4 py-2 bg-[#C6A96B]/10 text-[#C6A96B] rounded-full text-sm font-semibold">
            <PenTool className="w-4 h-4" />
            Service 02
          </span>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Gauche - Visuel Structuré */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ delay: 0.2 }}
            className="relative order-2 lg:order-1"
          >
            <div className="relative rounded-3xl overflow-hidden shadow-2xl border border-[#0F1C2E]/10">
              <div className="bg-[#0F1C2E] p-16 text-center">
                <div className="relative inline-block">
                  <PenTool className="w-20 h-20 text-[#C6A96B] mx-auto mb-6 opacity-80" />
                  {/* <div className="absolute -top-2 -right-2 w-6 h-6 border-t-2 border-r-2 border-[#de1f24]" /> */}
                </div>
                <h3 className="text-3xl font-light text-white mb-2">
                  Conception de <span className="font-bold">plans</span>
                </h3>
                <p className="text-white/50 font-serif italic text-lg">
                  Des bases claires pour construire sereinement
                </p>
              </div>
            </div>

            {/* Carte flottante Prix - Accent Doré */}
            <div className="absolute -bottom-6 -left-6 bg-white border border-[#C6A96B]/20 rounded-2xl p-5 shadow-2xl">
              <div className="flex items-baseline gap-1">
                <span className="text-2xl font-bold text-[#0F1C2E]">150€</span>
                <span className="text-gray-400 text-sm font-medium">/HT</span>
              </div>
              <p className="text-[10px] uppercase tracking-widest font-bold text-[#C6A96B]">
                À partir de
              </p>
            </div>
          </motion.div>

          {/* Droite - Contenu */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ delay: 0.3 }}
            className="space-y-8 order-1 lg:order-2"
          >
            <div className="space-y-4">
              <h2 className="text-4xl md:text-5xl font-light text-[#130e0f] leading-tight">
                Des plans qui <br />
                <span className="font-bold text-[#0F1C2E] border-b-4 border-[#C6A96B]/30">
                  vous ressemblent.
                </span>
              </h2>
              <p className="text-gray-600 leading-relaxed text-lg">
                Transformez vos idées en documents techniques rigoureux.
                Bénéficiez d&apos;une expertise parfaitement adaptée aux
                exigences du terrain.
              </p>
            </div>

            {/* Grille bénéfices - Style Icônes Minimalistes */}
            <div className="grid grid-cols-2 gap-6">
              {BENEFITS.map((benefit, idx) => (
                <div key={idx} className="flex items-start gap-4 group">
                  <div className="w-10 h-10 bg-white border border-[#C6A96B]/20 rounded-xl flex items-center justify-center shrink-0 shadow-sm group-hover:bg-[#C6A96B] group-hover:text-white transition-all duration-300">
                    <benefit.icon className="w-5 h-5 text-[#C6A96B] group-hover:text-white" />
                  </div>
                  <div>
                    <div className="font-bold text-[#0F1C2E] text-sm uppercase tracking-tight">
                      {benefit.title}
                    </div>
                    <div className="text-xs text-gray-500 leading-snug">
                      {benefit.desc}
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Features & Action */}
            <div className="bg-white p-8 rounded-2xl border border-gray-100 shadow-sm space-y-6">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {FEATURES.map((feature, idx) => (
                  <div
                    key={idx}
                    className="flex items-center gap-3 text-sm font-medium text-gray-700"
                  >
                    <CheckCircle2 className="w-4 h-4 text-[#de1f24]" />
                    <span>{feature}</span>
                  </div>
                ))}
              </div>

              <Link
                href="/contact"
                className="inline-flex items-center justify-center gap-3 w-full px-8 py-4 bg-[#0F1C2E] text-white rounded-xl font-bold hover:bg-[#16263d] transition-all group shadow-xl shadow-[#0F1C2E]/20"
              >
                Demander un devis gratuit
                <ArrowRight className="w-5 h-5 text-[#C6A96B] group-hover:translate-x-1 transition-transform" />
              </Link>
            </div>

            {/* Accompagnement - Badge discret */}
            <div className="flex items-center gap-4 p-4 border-l-4 border-[#C6A96B] bg-[#F6EDE4]/50 rounded-r-xl">
              <HeartHandshake className="w-6 h-6 text-[#C6A96B] shrink-0" />
              <p className="text-xs text-gray-600 leading-relaxed">
                <span className="font-bold text-[#0F1C2E] uppercase tracking-tighter">
                  Projet complexe ?
                </span>
                <br />
                Nous adaptons nos livrables à vos contraintes techniques et
                budgétaires.
              </p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
