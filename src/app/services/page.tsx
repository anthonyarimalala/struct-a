"use client";

import { motion } from "framer-motion";
import Conception from "./components/Conception";
import DeclarationPrealable from "./components/DeclarationPrealable";
import Permis from "./components/Permis";

export default function ServicesPage() {
  return (
    <main className="min-h-screen bg-white">
      {/* Hero Section */}
      <section className="relative bg-linear-to-br from-[#0F1C2E] via-[#1a2a3e] to-[#0F1C2E] text-white overflow-hidden">
        <div className="absolute inset-0 bg-[url('/grid.svg')] opacity-10" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 md:py-32">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center max-w-3xl mx-auto"
          >
            <h1 className="text-4xl md:text-6xl font-bold mb-6">
              Nos Services
            </h1>
            <p className="text-lg md:text-xl text-gray-300 mb-8">
              Accompagnement sur mesure pour tous vos projets d&apos;architecture et d&apos;urbanisme
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a
                href="/contact"
                className="inline-flex items-center justify-center px-6 py-3 bg-[#C6A96B] text-white rounded-full font-semibold hover:bg-[#C6A96B]/90 transition-all transform hover:scale-105"
              >
                Demander un devis
              </a>
              <a
                href="/tarifs"
                className="inline-flex items-center justify-center px-6 py-3 bg-white/10 backdrop-blur-sm rounded-full font-semibold hover:bg-white/20 transition-all"
              >
                Voir nos tarifs
              </a>
            </div>
          </motion.div>
        </div>

        {/* Vague décorative */}
        <div className="absolute bottom-0 left-0 right-0">
          <svg
            viewBox="0 0 1440 120"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            className="w-full"
          >
            <path
              d="M0 120L60 110C120 100 240 80 360 75C480 70 600 80 720 85C840 90 960 90 1080 85C1200 80 1320 70 1380 65L1440 60V120H1380C1320 120 1200 120 1080 120C960 120 840 120 720 120C600 120 480 120 360 120C240 120 120 120 60 120H0Z"
              fill="white"
            />
          </svg>
        </div>
      </section>

      {/* Import des trois composants services */}
      <Conception />
      <DeclarationPrealable />
      <Permis />

      {/* CTA Finale */}
      <section className="py-20 bg-[#0F1C2E]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
              Prêt à démarrer votre projet ?
            </h2>
            <p className="text-lg text-gray-300 mb-8">
              Contactez-nous dès aujourd&apos;hui pour un devis gratuit et personnalisé
            </p>
            <a
              href="/contact"
              className="inline-flex items-center justify-center px-8 py-4 bg-[#C6A96B] text-white rounded-full font-semibold hover:bg-[#C6A96B]/90 transition-all transform hover:scale-105"
            >
              Prendre rendez-vous
            </a>
          </motion.div>
        </div>
      </section>
    </main>
  );
}