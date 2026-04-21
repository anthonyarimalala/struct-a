interface TarifsSectionProps {
  id: string;
}

interface PricingPlan {
  name: string;
  price: string;
  description: string;
  features: string[];
  highlighted?: boolean;
}

const pricingPlans: PricingPlan[] = [
  {
    name: "Essentiel",
    price: "990€",
    description: "Pour démarrer votre projet sur des bases conformes.",
    features: ["Étude de faisabilité", "Plans préliminaires", "Conseils réglementaires"],
  },
  {
    name: "Standard",
    price: "1 890€",
    description: "La solution la plus choisie pour un dossier complet.",
    features: ["Conception détaillée", "Montage du dossier permis", "Suivi des échanges mairie"],
    highlighted: true,
  },
  {
    name: "Premium",
    price: "2 990€",
    description: "Accompagnement renforcé jusqu'à validation finale.",
    features: ["Pilotage intégral", "Optimisations administratives", "Assistance prioritaire"],
  },
];

export default function TarifsSection({ id }: Readonly<TarifsSectionProps>) {
  return (
    <section id={id} className="scroll-mt-28 bg-[#F6EDE4] py-20 md:py-24">
      <div className="mx-auto max-w-7xl px-6">
        <div className="mx-auto max-w-3xl text-center">
          <h2 className="text-3xl font-semibold text-[#0F1C2E] sm:text-4xl">Tarifs</h2>
          <p className="mt-4 text-base leading-relaxed text-[#0F1C2E]/75">
            Des formules claires et évolutives pour répondre au niveau d'accompagnement dont vous avez besoin.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-6 lg:grid-cols-3">
          {pricingPlans.map((plan) => (
            <article
              key={plan.name}
              className={`rounded-xl bg-white p-7 shadow-[0_6px_24px_rgba(15,28,46,0.08)] transition ${
                plan.highlighted ? "scale-[1.02] border-2 border-[#de1f24]" : "border border-transparent"
              }`}
            >
              <h3 className="text-2xl font-semibold text-[#0F1C2E]">{plan.name}</h3>
              <p className="mt-3 text-4xl font-semibold text-[#0F1C2E]">{plan.price}</p>
              <p className="mt-3 text-sm leading-7 text-[#0F1C2E]/75">{plan.description}</p>

              <ul className="mt-6 space-y-2 text-sm text-[#0F1C2E]/85">
                {plan.features.map((feature) => (
                  <li key={feature} className="flex items-start gap-2">
                    <span className="mt-1 h-2 w-2 rounded-full bg-[#C6A96B]" aria-hidden="true" />
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>

              <a
                href="#contact"
                className="mt-8 inline-flex w-full items-center justify-center rounded-md border border-[#de1f24] bg-[#de1f24] px-5 py-3 text-sm font-semibold text-[#fdfdfd] transition hover:bg-[#b9191d]"
              >
                Choisir cette formule
              </a>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
