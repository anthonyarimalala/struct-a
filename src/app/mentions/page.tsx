import React from 'react';

export default function MentionsLegales() {
  return (
    <main className="max-w-3xl mx-auto p-6 bg-[#fdfdfd] text-[#130e0f]">
      <h1 className="text-2xl font-bold mb-8 text-[#0F1C2E]">Mentions Légales</h1>
      
      <div className="space-y-8">
        <section>
          <h2 className="text-lg font-bold mb-4 text-[#0F1C2E]">1. Identification de l&apos;entreprise</h2>
          <div className="space-y-1">
            <p><strong>Dénomination Sociale :</strong> STRUCT-ARCH</p>
            <p><strong>Nom Commercial :</strong> STRUCT-A</p>
            <p><strong>Forme Juridique :</strong> SARL (Société à Responsabilité Limitée)</p>
            <p><strong>Siège Social :</strong> Lot C 156 E Andranomena, Antananarivo VI, Madagascar</p>
            <p><strong>NIF :</strong> 4019570659</p>
            <p><strong>STAT :</strong> 41001112026010219</p>
            <p><strong>RCS :</strong> 2026B00223</p>
          </div>
        </section>

        <section>
          <h2 className="text-lg font-bold mb-4 text-[#0F1C2E]">2. Direction et Contact</h2>
          <div className="space-y-1">
            <p><strong>Gérant :</strong> RAKOTOARIMALALA Asera Andrianina Luca</p>
            <p><strong>Co-Gérant :</strong> ANDRIANAIVO RIJA HERINIAINA</p>
            <p><strong>E-mail :</strong> rijaleova@gmail.com</p>
            <p><strong>Téléphone :</strong> 038 08 200 92</p>
          </div>
        </section>

        <section>
          <h2 className="text-lg font-bold mb-4 text-[#0F1C2E]">3. Activités du site</h2>
          <p className="mb-2">Le site présente les services de STRUCT-ARCH, incluant les travaux de bâtiment, le génie civil, les ouvrages bois et métalliques, ainsi que l&apos;aménagement paysager.</p>
          <p>Il expose également les services du bureau d&apos;études STRUCT-A spécialisé dans la conception de plans architecturaux, la modélisation 3D et la préparation de dossiers d&apos;urbanisme pour le marché français (Permis de Construire et Déclaration Préalable).</p>
        </section>

        <section className="pt-4 border-t border-[#C6A96B]">
          <h2 className="text-lg font-bold mb-2 text-[#0F1C2E]">Hébergement</h2>
          <p>Ce site est hébergé par : Netlify.</p>
        </section>
      </div>
    </main>
  );
}