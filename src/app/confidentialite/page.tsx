import React from "react";

export default function Confidentialite() {
  return (
    <main className="max-w-3xl mx-auto p-6 bg-[#fdfdfd] text-[#130e0f]">
      <h1 className="text-2xl font-bold mb-8 text-[#0F1C2E]">
        Politique de Confidentialité
      </h1>

      <div className="space-y-8">
        <section>
          <h2 className="text-lg font-bold mb-4 text-[#0F1C2E]">
            1. Collecte des données
          </h2>
          <p className="mb-4">
            STRUCT-ARCH collecte des données lors de l&apos;étude de votre
            projet de construction ou de rénovation. Ces données incluent les
            informations nécessaires à l&apos;analyse de vos besoins techniques
            et des contraintes du terrain.
          </p>
          <ul className="list-disc ml-5 space-y-1 text-sm">
            <li>Élaboration de devis détaillés et de plannings</li>
            <li>Production de plans selon vos standards</li>
            <li>Constitution de dossiers d&apos;urbanisme (PC/DP)</li>
          </ul>
        </section>

        <section>
          <h2 className="text-lg font-bold mb-4 text-[#0F1C2E]">
            2. Utilisation et Destinataires
          </h2>
          <p className="mb-2">
            Vos informations sont traitées par notre équipe interne qualifiée,
            comprenant des techniciens supérieurs, des dessinateurs métreurs et
            des conducteurs de travaux.
          </p>
          <p>
            Les données servent exclusivement à la réalisation des prestations
            souscrites et ne sont jamais cédées à des tiers sans votre
            consentement préalable.
          </p>
        </section>

        <section>
          <h2 className="text-lg font-bold mb-4 text-[#0F1C2E]">3. Sécurité</h2>
          <p className="italic border-l-4 border-[#C6A96B] pl-4 py-1 text-gray-700">
            La maîtrise des risques et la protection des informations
            constituent une priorité absolue pour STRUCT-ARCH. Nous nous
            engageons à intégrer la sécurité dans la planification et
            l&apos;organisation de l&apos;ensemble de nos projets pour garantir
            une amélioration continue.
          </p>
        </section>

        <section>
          <h2 className="text-lg font-bold mb-4 text-[#0F1C2E]">
            4. Vos Droits
          </h2>
          <p>
            Vous disposez d&apos;un droit d&apos;accès, de rectification et de
            suppression de vos données personnelles.
          </p>
          <p className="mt-2 font-bold">Contact : rijaleova@gmail.com</p>
        </section>

        <footer className="text-xs text-gray-400 pt-8">
          Dernière mise à jour : 30/04/2026 | © STRUCT-ARCH
        </footer>
      </div>
    </main>
  );
}
