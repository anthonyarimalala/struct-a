"use client";

import { motion } from "framer-motion";

export default function HeroSection() {
  return (
    <section className="relative min-h-[50vh] flex items-center justify-center overflow-hidden">
      {/* Background principal */}
      <div 
        className="absolute inset-0 bg-linear-to-br from-[#0F1C2E] via-[#1a2a3e] to-[#0F1C2E]" 
        style={{ 
          clipPath: "ellipse(150% 100% at 50% 0%)" 
        }}
      />
      
      {/* Effets de lumière */}
      <div className="absolute inset-0 opacity-30" style={{ clipPath: "ellipse(150% 100% at 50% 0%)" }}>
        <div className="absolute top-0 left-10 w-48 h-48 bg-[#de1f24]/20 rounded-full blur-3xl animate-pulse" />
        <div className="absolute bottom-0 right-10 w-64 h-64 bg-[#C6A96B]/20 rounded-full blur-3xl animate-pulse delay-1000" />
      </div>

      {/* Contenu */}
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
  );
}