// app/components/AboutSection.tsx
import { Building2, FileText, ArrowRight, CheckCircle, Clock } from "lucide-react";

export default function AboutSection() {
  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12 animate-fade-in-up">
          <h2 className="text-3xl md:text-4xl font-bold text-[#130e0f] mb-4 flex items-center justify-center gap-3">
            <Building2 className="w-8 h-8 text-[#de1f24]" />
            Qui sommes-nous ?
          </h2>
          <div className="w-20 h-1 bg-[#de1f24] mx-auto"></div>
        </div>

        <div className="grid gap-12 items-start animate-fade-in-up animation-delay-200">
          <div className="space-y-6 text-[#130e0f]">
            <p className="text-lg leading-relaxed">
              <span className="font-bold text-[#de1f24]">STRUCT-A</span> est
              une société spécialisée dans la conception de plans
              architecturaux, la constitution de dossiers administratifs
              d&apos;urbanisme et l&apos;accompagnement complet pour
              l&apos;obtention des autorisations.
            </p>
            <p className="text-lg leading-relaxed">
              Notre équipe technique dispose d&apos;une solide expérience dans
              tous types de bâtiments et travaux publics. Les compétences
              techniques, le savoir-faire opérationnel ainsi que les
              références acquises constituent aujourd&apos;hui le socle
              d&apos;expertise de STRUCT-A.
            </p>
          </div>
        </div>

        {/* Bloc : Simplifiez vos démarches */}
        <div className="mt-16 animate-fade-in-up animation-delay-400">
          <div className="bg-linear-to-br from-[#F6EDE4] to-white rounded-2xl shadow-xl border border-[#C6A96B]/20 p-6 md:p-10">
            <div className="text-center mb-8">
              <h3 className="text-2xl md:text-3xl font-bold text-[#130e0f]">
                Simplifiez vos démarches administratives et architecturales
              </h3>
              <p className="text-[#130e0f]/70 mt-3 max-w-2xl mx-auto text-lg">
                Que vous soyez un particulier, un investisseur ou un
                auto-constructeur, nous accélérons vos projets de rénovation
                et d&apos;agrandissement.
              </p>
            </div>

            <div className="grid md:grid-cols-2 gap-6">
              {/* Carte Urbanisme */}
              <div className="group bg-white rounded-xl p-6 shadow-md hover:shadow-lg transition-all duration-300 border border-[#C6A96B]/10 hover:border-[#C6A96B]/40">
                <div className="flex items-center gap-3 mb-4">
                  <div className="p-2 bg-[#de1f24]/10 rounded-lg group-hover:bg-[#de1f24]/20 transition-colors">
                    <FileText className="w-6 h-6 text-[#de1f24]" />
                  </div>
                  <h4 className="text-xl font-semibold text-[#130e0f]">
                    Urbanisme
                  </h4>
                </div>
                <p className="text-[#130e0f]/80 leading-relaxed">
                  Dossiers DP & Permis de Construire – Constitution et suivi
                  complet.
                </p>
                <div className="mt-4 flex items-center text-[#de1f24] text-sm font-medium">
                  <span>Conformité garantie</span>
                  <ArrowRight className="w-4 h-4 ml-1 group-hover:translate-x-1 transition-transform" />
                </div>
              </div>

              {/* Carte Conception */}
              <div className="group bg-white rounded-xl p-6 shadow-md hover:shadow-lg transition-all duration-300 border border-[#C6A96B]/10 hover:border-[#C6A96B]/40">
                <div className="flex items-center gap-3 mb-4">
                  <div className="p-2 bg-[#de1f24]/10 rounded-lg group-hover:bg-[#de1f24]/20 transition-colors">
                    <Building2 className="w-6 h-6 text-[#de1f24]" />
                  </div>
                  <h4 className="text-xl font-semibold text-[#130e0f]">
                    Conception
                  </h4>
                </div>
                <p className="text-[#130e0f]/80 leading-relaxed">
                  Modélisation architecturale haute précision – Plans 2D & 3D
                  sur mesure.
                </p>
                <div className="mt-4 flex items-center text-[#de1f24] text-sm font-medium">
                  <span>Sur devis personnalisé</span>
                  <ArrowRight className="w-4 h-4 ml-1 group-hover:translate-x-1 transition-transform" />
                </div>
              </div>
            </div>

            {/* Ligne de séparation */}
            <div className="mt-8 text-center text-sm text-[#130e0f]/50 border-t border-[#C6A96B]/20 pt-6">
              <span className="inline-flex items-center gap-1">
                <CheckCircle className="w-4 h-4 text-[#C6A96B]" />
                Accompagnement personnalisé
              </span>
              <span className="mx-2">•</span>
              <span className="inline-flex items-center gap-1">
                <Clock className="w-4 h-4 text-[#C6A96B]" />
                Délais maîtrisés
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}