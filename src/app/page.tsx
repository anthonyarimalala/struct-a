// app/page.tsx
import { Rocket, ArrowRight } from "lucide-react";
import Link from "next/link";

export default function HomePage() {
  return (
    <div className="flex flex-col">
      {/* --- Section HERO --- */}
      <section className="relative bg-white py-16 lg:py-24 overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center lg:text-left lg:grid lg:grid-cols-2 lg:gap-12 items-center">
            
            {/* Texte à gauche */}
            <div>
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-[#111827] tracking-tight mb-6">
                Concrétisez vos projets avec <span className="text-[#ff3131]">STRUCT-A</span>
              </h1>
              <p className="text-lg text-[#4b5563] mb-10 max-w-2xl mx-auto lg:mx-0">
                De la conception de plans au permis de construire, nous vous accompagnons 
                dans toutes vos démarches administratives et techniques.
              </p>
              
              <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
                <Link
                  href="/#demarrer"
                  className="px-8 py-4 bg-[#ff3131] text-white font-bold rounded-[6px] shadow-lg hover:shadow-[#ff3131]/30 transition-all flex items-center justify-center gap-2 group"
                >
                  Démarrer mon projet
                  <Rocket className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </Link>
                
                <Link
                  href="/#realisations"
                  className="px-8 py-4 border border-[#e5e7eb] text-[#111827] font-semibold rounded-[6px] hover:bg-[#f9fafb] transition-all flex items-center justify-center gap-2"
                >
                  Voir nos réalisations
                  <ArrowRight className="w-5 h-5" />
                </Link>
              </div>
            </div>

            {/* Image ou visuel à droite */}
            <div className="mt-12 lg:mt-0 relative">
              <div className="aspect-square bg-[#fff1f1] rounded-2xl flex items-center justify-center border-2 border-dashed border-[#ff3131]/20">
                <p className="text-[#ff3131] font-medium">Illustration ou Image du Projet</p>
                {/* Plus tard, tu pourras mettre ici une vraie Image Next.js */}
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* --- Section suivante (exemple) --- */}
      <section id="conception" className="py-20 bg-[#f9fafb]">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold text-[#111827]">Nos Services</h2>
          {/* Tes cartes de services ici */}
        </div>
      </section>
    </div>
  );
}