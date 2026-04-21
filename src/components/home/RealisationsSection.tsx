interface RealisationsSectionProps {
  id: string;
}

interface RealisationCard {
  title: string;
  location: string;
  type: string;
}

const realisations: RealisationCard[] = [
  { title: "Maison Contemporaine", location: "Nantes", type: "Permis validé" },
  { title: "Extension Familiale", location: "Lyon", type: "Déclaration préalable" },
  { title: "Villa Bioclimatique", location: "Bordeaux", type: "Conception complète" },
  { title: "Rénovation Patrimoniale", location: "Paris", type: "Études + dépôt" },
  { title: "Maison de Ville", location: "Toulouse", type: "Permis de construire" },
  { title: "Projet Locatif", location: "Montpellier", type: "Avant-projet" },
];

export default function RealisationsSection({ id }: Readonly<RealisationsSectionProps>) {
  return (
    <section id={id} className="scroll-mt-28 bg-[#0F1C2E] py-20 md:py-24">
      <div className="mx-auto max-w-7xl px-6">
        <div className="mx-auto max-w-3xl text-center">
          <h2 className="text-3xl font-semibold text-[#fdfdfd] sm:text-4xl">Réalisations</h2>
          <p className="mt-4 text-base leading-relaxed text-white/75">
            Quelques exemples de projets accompagnés par Struct-A, de la conception initiale au dépôt administratif.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {realisations.map((item) => (
            <article key={`${item.title}-${item.location}`} className="rounded-xl border border-white/10 bg-white/5 p-6 backdrop-blur-sm">
              <div className="h-40 rounded-lg bg-gradient-to-br from-white/15 to-transparent" />
              <h3 className="mt-5 text-lg font-semibold text-[#fdfdfd]">{item.title}</h3>
              <p className="mt-2 text-sm text-white/70">{item.location}</p>
              <span className="mt-4 inline-flex rounded-full bg-[rgba(198,169,107,0.18)] px-3 py-1 text-xs font-medium text-[#C6A96B]">
                {item.type}
              </span>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
