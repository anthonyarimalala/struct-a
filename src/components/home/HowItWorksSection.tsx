interface HowItWorksSectionProps {
  id: string;
}

interface Step {
  number: string;
  title: string;
  description: string;
}

const steps: Step[] = [
  {
    number: "01",
    title: "Premier échange",
    description: "Nous analysons vos objectifs, votre terrain et vos contraintes réglementaires.",
  },
  {
    number: "02",
    title: "Conception des plans",
    description: "Nous élaborons des plans optimisés et conformes à votre vision architecturale.",
  },
  {
    number: "03",
    title: "Montage du dossier",
    description: "Nous constituons toutes les pièces administratives nécessaires au dépôt.",
  },
  {
    number: "04",
    title: "Suivi jusqu'à validation",
    description: "Nous suivons les échanges avec l'administration jusqu'à obtention de l'accord.",
  },
];

export default function HowItWorksSection({ id }: Readonly<HowItWorksSectionProps>) {
  return (
    <section id={id} className="scroll-mt-28 bg-white py-20 md:py-24">
      <div className="mx-auto max-w-7xl px-6">
        <div className="mx-auto max-w-3xl text-center">
          <h2 className="text-3xl font-semibold text-[#0F1C2E] sm:text-4xl">Comment ça marche ?</h2>
          <p className="mt-4 text-base leading-relaxed text-[#0F1C2E]/75">
            Un parcours fluide et transparent en 4 étapes, pensé pour sécuriser votre projet de construction.
          </p>
        </div>

        <div className="relative mt-14 grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-4">
          <div className="absolute left-[12.5%] right-[12.5%] top-6 hidden h-0.5 bg-[#C6A96B] lg:block" aria-hidden="true" />

          {steps.map((step) => (
            <article key={step.number} className="relative rounded-xl border border-[#0F1C2E]/10 bg-white p-6">
              <div className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-full bg-[#de1f24] text-sm font-semibold text-[#fdfdfd]">
                {step.number}
              </div>
              <h3 className="text-lg font-semibold text-[#0F1C2E]">{step.title}</h3>
              <p className="mt-3 text-sm leading-7 text-[#0F1C2E]/75">{step.description}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
