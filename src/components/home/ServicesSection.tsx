interface ServicesSectionProps {
  id: string;
}

interface ServiceCard {
  id: string;
  title: string;
  description: string;
  icon: React.ReactNode;
}

const serviceCards: ServiceCard[] = [
  {
    id: "conception-plans",
    title: "Conception de Plans",
    description:
      "Des plans fonctionnels, esthétiques et conformes à votre terrain pour lancer votre projet sur des bases solides.",
    icon: (
      <svg viewBox="0 0 24 24" className="h-12 w-12" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
        <path d="M3 20V7l9-4 9 4v13" />
        <path d="M9 20v-6h6v6" />
      </svg>
    ),
  },
  {
    id: "permis-construire",
    title: "Permis de Construire",
    description:
      "Nous préparons un dossier complet et conforme pour maximiser vos chances d'obtention rapide du permis.",
    icon: (
      <svg viewBox="0 0 24 24" className="h-12 w-12" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
        <path d="M7 3h8l4 4v14H7z" />
        <path d="M15 3v4h4" />
        <path d="M10 13h6M10 17h6" />
      </svg>
    ),
  },
  {
    id: "declaration-prealable",
    title: "Déclaration Préalable",
    description:
      "Pour vos extensions ou rénovations, nous constituons votre déclaration préalable avec précision et efficacité.",
    icon: (
      <svg viewBox="0 0 24 24" className="h-12 w-12" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
        <path d="M5 4h14v16H5z" />
        <path d="M8 8h8M8 12h8M8 16h5" />
      </svg>
    ),
  },
];

export default function ServicesSection({ id }: Readonly<ServicesSectionProps>) {
  return (
    <section id={id} className="scroll-mt-28 bg-[#F6EDE4] py-20 md:py-24">
      <div className="mx-auto max-w-7xl px-6">
        <div className="mx-auto max-w-3xl text-center">
          <h2 className="text-3xl font-semibold text-[#0F1C2E] sm:text-4xl">Nos Services</h2>
          <p className="mt-4 text-base leading-relaxed text-[#0F1C2E]/80">
            Une offre complète pour transformer votre idée en dossier prêt à déposer, avec un accompagnement sur mesure.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {serviceCards.map((card) => (
            <article
              key={card.id}
              id={card.id}
              className="scroll-mt-28 rounded-xl bg-white p-7 shadow-[0_6px_24px_rgba(15,28,46,0.08)] transition duration-300 hover:-translate-y-1 hover:shadow-[0_10px_28px_rgba(15,28,46,0.16)]"
            >
              <div className="text-[#de1f24]">{card.icon}</div>
              <h3 className="mt-5 text-xl font-semibold text-[#0F1C2E]">{card.title}</h3>
              <p className="mt-3 text-sm leading-7 text-[#0F1C2E]/75">{card.description}</p>
              <a href={`#${card.id}`} className="mt-6 inline-flex text-sm font-medium text-[#C6A96B] transition hover:text-[#de1f24]">
                En savoir plus →
              </a>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
