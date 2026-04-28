"use client";

import { motion } from "framer-motion";
import { ChevronRight } from "lucide-react";
import Conception from "./components/Conception";
import DeclarationPrealable from "./components/DeclarationPrealable";
import Permis from "./components/Permis";
import Modelisation from "./components/Modelisation";

export default function ServicesPage() {

  return (
    <main className="min-h-screen bg-white">
      
      {/* Hero Section épurée */}
      <section className="relative min-h-[50vh] flex items-center justify-center overflow-hidden">
  {/* Background principal - Conservé à l'identique */}
  <div 
    className="absolute inset-0 bg-linear-to-br from-[#0F1C2E] via-[#1a2a3e] to-[#0F1C2E]" 
    style={{ 
      clipPath: "ellipse(150% 100% at 50% 0%)" 
    }}
  />
  
  {/* Effets de lumière - Adaptés pour ne pas déborder sur une petite hauteur */}
  <div className="absolute inset-0 opacity-30" style={{ clipPath: "ellipse(150% 100% at 50% 0%)" }}>
    <div className="absolute top-0 left-10 w-48 h-48 bg-[#de1f24]/20 rounded-full blur-3xl animate-pulse" />
    <div className="absolute bottom-0 right-10 w-64 h-64 bg-[#C6A96B]/20 rounded-full blur-3xl animate-pulse delay-1000" />
  </div>

  {/* Contenu - Réduction du padding bottom et ajustement des marges */}
  <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center py-8">
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8 }}
    >
      <h1 className="text-4xl md:text-6xl font-bold text-white mb-4">
        Donnez vie à vos
        <span className="block text-[#C6A96B] mt-1">projets architecturaux</span>
      </h1>
      
      <p className="text-base md:text-lg text-gray-300 max-w-2xl mx-auto mb-6">
        Des services clairs, transparents et adaptés à chaque étape de votre construction
      </p>
    </motion.div>
  </div>
</section>

      {/* Services avec sections distinctes visuellement */}
      <Modelisation />
      <Conception />
      <DeclarationPrealable />
      <Permis />

      {/* CTA finale simplifiée */}
      <section className="relative py-24 overflow-hidden">
        <div className="absolute inset-0 bg-linear-to-r from-[#0F1C2E] to-[#1a2a3e]" />
        <div className="absolute inset-0 bg-[url(&quot;data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23C6A96B' fill-opacity='0.05'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E&quot;)] opacity-10" />
        
        <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
              Une question ? Un projet ?
            </h2>
            <p className="text-lg text-gray-300 mb-8">
              Échangeons ensemble autour de vos besoins
            </p>
            <motion.a
              href="/contact"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="inline-flex items-center gap-2 px-8 py-4 bg-[#C6A96B] text-[#130e0f] rounded-full font-semibold shadow-lg hover:shadow-xl transition-all"
            >
              Contactez-nous
              <ChevronRight className="w-5 h-5" />
            </motion.a>
          </motion.div>
        </div>
      </section>
    </main>
  );
}