"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Mail, Phone, MapPin, Send, CheckCircle } from "lucide-react";

// -----------------------------------------------
// Variantes d'animation
// -----------------------------------------------
const fadeUp = {
  hidden: { opacity: 0, y: 10 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
};

export default function ContactPage() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    projectType: "",
    message: "",
  });

  const [submitted, setSubmitted] = useState(false);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Simulation d'envoi (à remplacer par votre logique)
    console.log("Formulaire envoyé :", form);
    setSubmitted(true);
  };

  return (
    <main className="relative min-h-screen bg-white overflow-hidden font-sans text-gray-900">
      {/* Fond discret */}
      <div className="absolute top-0 left-0 w-full h-64 bg-gradient-to-b from-[#F6EDE4]/30 to-transparent pointer-events-none" />

      <div className="relative max-w-6xl mx-auto py-16 px-4 sm:px-6 lg:px-8">
        {/* En-tête */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={fadeUp}
          className="text-center mb-16"
        >
          <h1 className="text-4xl md:text-5xl font-bold tracking-tight text-[#0F1C2E]">
            Discutons de votre projet
          </h1>
          <p className="mt-4 text-lg text-gray-500 max-w-xl mx-auto">
            Remplissez le formulaire ci-dessous et nous vous répondrons sous 24h ouvrées.
          </p>
        </motion.div>

        {/* Contenu : deux colonnes (formulaire + infos) */}
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-12 max-w-5xl mx-auto">
          {/* Formulaire - occupe 3 colonnes */}
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={{
              hidden: {},
              visible: { transition: { staggerChildren: 0.1 } },
            }}
            className="lg:col-span-3"
          >
            {!submitted ? (
              <form onSubmit={handleSubmit} className="space-y-6">
                {/* Nom */}
                <motion.div variants={fadeUp}>
                  <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-1">
                    Nom complet
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    required
                    value={form.name}
                    onChange={handleChange}
                    className="w-full px-4 py-3 rounded-xl border border-gray-200 bg-gray-50 focus:bg-white focus:border-[#C6A96B] focus:ring-2 focus:ring-[#C6A96B]/20 outline-none transition-all"
                    placeholder="Jean Dupont"
                  />
                </motion.div>

                {/* Email */}
                <motion.div variants={fadeUp}>
                  <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-1">
                    Adresse email
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    required
                    value={form.email}
                    onChange={handleChange}
                    className="w-full px-4 py-3 rounded-xl border border-gray-200 bg-gray-50 focus:bg-white focus:border-[#C6A96B] focus:ring-2 focus:ring-[#C6A96B]/20 outline-none transition-all"
                    placeholder="jean@exemple.com"
                  />
                </motion.div>

                {/* Téléphone (optionnel) */}
                <motion.div variants={fadeUp}>
                  <label htmlFor="phone" className="block text-sm font-medium text-gray-700 mb-1">
                    Téléphone <span className="text-gray-400">(optionnel)</span>
                  </label>
                  <input
                    type="tel"
                    id="phone"
                    name="phone"
                    value={form.phone}
                    onChange={handleChange}
                    className="w-full px-4 py-3 rounded-xl border border-gray-200 bg-gray-50 focus:bg-white focus:border-[#C6A96B] focus:ring-2 focus:ring-[#C6A96B]/20 outline-none transition-all"
                    placeholder="06 12 34 56 78"
                  />
                </motion.div>

                {/* Type de projet */}
                <motion.div variants={fadeUp}>
                  <label htmlFor="projectType" className="block text-sm font-medium text-gray-700 mb-1">
                    Type de projet
                  </label>
                  <select
                    id="projectType"
                    name="projectType"
                    required
                    value={form.projectType}
                    onChange={handleChange}
                    className="w-full px-4 py-3 rounded-xl border border-gray-200 bg-gray-50 focus:bg-white focus:border-[#C6A96B] focus:ring-2 focus:ring-[#C6A96B]/20 outline-none transition-all appearance-none"
                  >
                    <option value="" disabled>Sélectionnez...</option>
                    <option value="Permis de construire">Permis de construire</option>
                    <option value="Déclaration préalable">Déclaration préalable</option>
                    <option value="Autre">Autre</option>
                  </select>
                </motion.div>

                {/* Message */}
                <motion.div variants={fadeUp}>
                  <label htmlFor="message" className="block text-sm font-medium text-gray-700 mb-1">
                    Votre message
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    rows={5}
                    required
                    value={form.message}
                    onChange={handleChange}
                    className="w-full px-4 py-3 rounded-xl border border-gray-200 bg-gray-50 focus:bg-white focus:border-[#C6A96B] focus:ring-2 focus:ring-[#C6A96B]/20 outline-none transition-all resize-none"
                    placeholder="Décrivez votre projet : surface, localisation, délais..."
                  />
                </motion.div>

                {/* Bouton Envoyer */}
                <motion.button
                  variants={fadeUp}
                  type="submit"
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#0F1C2E] text-white font-medium shadow-lg shadow-[#0F1C2E]/10 hover:bg-[#0F1C2E]/90 transition-all mt-2"
                >
                  <Send className="w-4 h-4" />
                  Envoyer ma demande
                </motion.button>
              </form>
            ) : (
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="bg-[#F6EDE4]/30 border border-[#F6EDE4] rounded-2xl p-8 text-center"
              >
                <CheckCircle className="w-12 h-12 text-[#C6A96B] mx-auto mb-4" />
                <h2 className="text-2xl font-bold text-[#0F1C2E] mb-2">
                  Merci pour votre message !
                </h2>
                <p className="text-gray-600">
                  Nous l’avons bien reçu et vous répondrons dans les plus brefs délais.
                </p>
              </motion.div>
            )}
          </motion.div>

          {/* Infos de contact - occupe 2 colonnes */}
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={{
              hidden: {},
              visible: { transition: { staggerChildren: 0.15 } },
            }}
            className="lg:col-span-2 space-y-8"
          >
            {/* Petit mot d'accroche */}
            <motion.div variants={fadeUp} className="bg-[#F6EDE4]/20 border border-[#F6EDE4] rounded-2xl p-6">
              <p className="text-gray-700 text-sm leading-relaxed">
                <span className="font-semibold text-[#0F1C2E]">Une question ?</span>{" "}
                Vous pouvez aussi nous joindre directement par téléphone ou par email.
                Nous sommes disponibles du lundi au vendredi, de 9h à 18h.
              </p>
            </motion.div>

            {/* Adresse */}
            <motion.div variants={fadeUp} className="flex items-start gap-4">
              <div className="p-2 rounded-full bg-[#F6EDE4] flex-shrink-0">
                <MapPin className="w-5 h-5 text-[#C6A96B]" />
              </div>
              <div>
                <h3 className="font-semibold text-[#0F1C2E] text-sm">Adresse</h3>
                <p className="text-gray-600 text-sm mt-1">
                  123 rue de l'Urbanisme<br />
                  75000 Paris, France
                </p>
              </div>
            </motion.div>

            {/* Téléphone */}
            <motion.div variants={fadeUp} className="flex items-start gap-4">
              <div className="p-2 rounded-full bg-[#F6EDE4] flex-shrink-0">
                <Phone className="w-5 h-5 text-[#C6A96B]" />
              </div>
              <div>
                <h3 className="font-semibold text-[#0F1C2E] text-sm">Téléphone</h3>
                <a href="tel:+33123456789" className="text-gray-600 text-sm hover:text-[#C6A96B] transition-colors">
                  01 23 45 67 89
                </a>
              </div>
            </motion.div>

            {/* Email */}
            <motion.div variants={fadeUp} className="flex items-start gap-4">
              <div className="p-2 rounded-full bg-[#F6EDE4] flex-shrink-0">
                <Mail className="w-5 h-5 text-[#C6A96B]" />
              </div>
              <div>
                <h3 className="font-semibold text-[#0F1C2E] text-sm">Email</h3>
                <a href="mailto:contact@votresite.fr" className="text-gray-600 text-sm hover:text-[#C6A96B] transition-colors break-all">
                  contact@votresite.fr
                </a>
              </div>
            </motion.div>

            {/* Petit plan ou illustration */}
            <motion.div
              variants={fadeUp}
              className="rounded-2xl overflow-hidden border border-[#F6EDE4] h-48 bg-[#F6EDE4]/30 flex items-center justify-center"
            >
              <MapPin className="w-8 h-8 text-[#C6A96B]/40" />
              <span className="text-gray-400 text-sm ml-2">Carte à venir</span>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </main>
  );
}