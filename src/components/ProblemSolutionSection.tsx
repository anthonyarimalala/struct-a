import {
  Clock,
  Ruler,
  XCircle,
  Building2,
  FileText,
  HelpingHand,
  CheckCircle2,
  AlertCircle,
  ArrowRight,
  Plus,
} from "lucide-react";

export default function ProblemSolutionSection() {
  return (
    <div className="antialiased text-[#130e0f] bg-white font-sans">
      {/* --- SECTION 1 : LE PROBLÈME (Fond Beige Doux) --- */}
      <section className="py-24 bg-[#F6EDE4]/50 border-b border-[#0F1C2E]/5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row gap-16 items-start">
            <div className="lg:w-1/2 lg:sticky lg:top-24">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#de1f24]/10 text-[#de1f24] text-xs font-bold uppercase tracking-[0.2em] mb-6">
                <AlertCircle className="w-4 h-4" />
                Le constat
              </div>
              <h2 className="text-4xl md:text-5xl font-light leading-tight mb-8 text-[#0F1C2E]">
                L&apos;administration ne doit plus être <br />
                <span className="font-bold text-[#de1f24]">
                  un obstacle à vos projets.
                </span>
              </h2>
              <p className="text-lg text-[#0F1C2E]/70 leading-relaxed max-w-xl">
                Entre réglementations changeantes et plans complexes, vos
                démarches peuvent vite devenir un frein. Nous sécurisons chaque
                étape de votre dossier.
              </p>
            </div>

            <div className="lg:w-1/2 space-y-4">
              {[
                {
                  icon: Clock,
                  t: "Temps perdu",
                  d: "Des mois d'attente pour des dossiers mal préparés.",
                },
                {
                  icon: Ruler,
                  t: "Non-conformité",
                  d: "Le risque de devoir modifier vos plans après dépôt.",
                },
                {
                  icon: XCircle,
                  t: "Risque de refus",
                  d: "Une simple erreur peut annuler tout votre projet.",
                },
              ].map((item, i) => (
                <div
                  key={i}
                  className="group flex items-start p-8 bg-white/50 backdrop-blur-sm border border-white rounded-2xl transition-all duration-300 hover:bg-white hover:shadow-xl hover:shadow-[#de1f24]/5"
                >
                  <div className="w-10 h-10 shrink-0 rounded-lg bg-white shadow-sm flex items-center justify-center text-[#de1f24] border border-[#de1f24]/10">
                    <item.icon className="w-5 h-5" />
                  </div>
                  <div className="ml-6">
                    <h3 className="font-bold text-[#0F1C2E] uppercase tracking-wide text-sm mb-2">
                      {item.t}
                    </h3>
                    <p className="text-gray-500 text-sm leading-relaxed">
                      {item.d}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* --- SECTION 2 : LA SOLUTION (Fond Blanc, Structure "Grille") --- */}
      <section className="py-24 bg-white relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row items-end justify-between mb-16 gap-6">
            <div className="max-w-2xl">
              <div className="w-12 h-1 bg-[#C6A96B] mb-8"></div>
              <h2 className="text-4xl md:text-5xl font-light text-[#0F1C2E]">
                Struct-A simplifie <br />
                <span className="font-bold italic">chaque étape.</span>
              </h2>
            </div>
            <p className="text-[#0F1C2E]/50 text-lg max-w-xs border-l-2 border-[#C6A96B] pl-6 italic">
              &quot;Un dossier clair, complet et prêt à déposer.&quot;
            </p>
          </div>

          <div className="grid lg:grid-cols-3 gap-0 border border-gray-100 rounded-3xl overflow-hidden shadow-2xl shadow-[#C6A96B]/5">
            {[
              {
                icon: Building2,
                title: "Plans architecturaux",
                desc: "Conception technique précise respectant votre vision et les contraintes du terrain.",
              },
              {
                icon: FileText,
                title: "Dossiers d'urbanisme",
                desc: "Préparation complète de vos PC et DP pour une validation sans encombre.",
              },
              {
                icon: HelpingHand,
                title: "Assistance dédiée",
                desc: "Un accompagnement humain pour naviguer dans la complexité administrative.",
              },
            ].map((feature, i) => (
              <div
                key={i}
                className="group p-10 bg-white border-r border-b lg:border-b-0 last:border-r-0 border-gray-100 hover:bg-[#F6EDE4]/30 transition-all duration-500"
              >
                <div className="flex justify-between items-start mb-8">
                  <div className="w-12 h-12 rounded-full bg-[#0F1C2E] flex items-center justify-center text-[#C6A96B] group-hover:scale-110 transition-transform">
                    <feature.icon className="w-6 h-6" />
                  </div>
                  <Plus className="w-4 h-4 text-[#C6A96B] opacity-20" />
                </div>
                <h3 className="text-xl font-bold mb-4 text-[#0F1C2E] uppercase tracking-tight">
                  {feature.title}
                </h3>
                <p className="text-gray-500 leading-relaxed text-sm">
                  {feature.desc}
                </p>
                <div className="mt-8 flex items-center gap-2 text-xs font-black uppercase tracking-widest text-[#C6A96B] opacity-0 group-hover:opacity-100 transition-all translate-y-2 group-hover:translate-y-0">
                  Détails techniques <ArrowRight className="w-3 h-3" />
                </div>
              </div>
            ))}
          </div>

          {/* Outro : Expertise & Disclaimer */}
          <div className="mt-20 grid lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-7">
              <p className="text-xl text-[#0F1C2E] leading-relaxed font-light">
                Nous sommes une société spécialisée dans la conception de plans
                architecturaux, les dossiers d’urbanisme et l’accompagnement pour l’obtention des autorisations.
                Notre expertise repose sur une {" "}
                <span className="font-semibold underline decoration-[#C6A96B] underline-offset-8">
                  solide expérience
                </span>{" "}
                technique sur tous types de bâtiments.
              </p>
            </div>

            <div className="lg:col-span-5">
              <div className="relative p-8 bg-[#0F1C2E] rounded-2xl text-white overflow-hidden shadow-xl">
                {/* Petit élément de rappel du doré */}
                <div className="absolute top-0 right-0 w-2 h-full bg-[#C6A96B]"></div>

                <div className="flex items-center gap-4 mb-3">
                  <div className="p-2 bg-white/10 rounded-lg">
                    <CheckCircle2 className="w-5 h-5 text-[#C6A96B]" />
                  </div>
                  <span className="text-xs font-bold uppercase tracking-widest text-[#C6A96B]">
                    Note importante
                  </span>
                </div>
                <p className="text-sm font-light text-gray-300 leading-snug">
                  Le dépôt officiel en mairie reste à{" "}
                  <strong>votre initiative exclusive.</strong>
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
