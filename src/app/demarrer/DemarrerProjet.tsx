"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import {
  FileText,
  Mail,
  Phone,
  MapPin,
  Send,
  CheckCircle,
  Home,
  Ruler,
} from "lucide-react";
import Link from "next/link";

// Variantes d'animation réutilisables
const fadeUp = {
  hidden: { opacity: 0, y: 10 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
};

export default function DemarrerProjetPage() {
  const [form, setForm] = useState({
    projectType: "",
    surface: "",
    street: "",
    postalCode: "",
    city: "",
    description: "",
    name: "",
    email: "",
    phone: "",
    consent: false,
  });

  const [submitted, setSubmitted] = useState(false);

  const handleChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >
  ) => {
    const { name, value, type } = e.target;
    if (type === "checkbox") {
      setForm({ ...form, [name]: (e.target as HTMLInputElement).checked });
    } else {
      setForm({ ...form, [name]: value });
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    try {
      await fetch(
        "https://script.google.com/macros/s/AKfycbx7BRESibJn-re3w2-6TDWHL1Lj6rGpncidfnRCMrfvyErpNIH6uDrq9QeElhvoT9Fx/exec",
        {
          method: "POST",
          body: JSON.stringify({
            typeProjet: form.projectType,
            surface: form.surface,
            rue: form.street,
            codePostal: form.postalCode,
            ville: form.city,
            description: form.description,
            nom: form.name,
            email: form.email,
            telephone: form.phone,
            politique: form.consent,
            key: "SECRET123",
          }),
        }
      );

      setSubmitted(true);
    } catch (error) {
      console.error("Erreur envoi :", error);
    }
  };

  return (
    <main className="relative min-h-screen bg-white overflow-hidden font-sans text-gray-900">
      {/* Fond décoratif */}
      <div className="absolute top-0 left-0 w-full h-64 bg-linear-to-b from-[#F6EDE4]/30 to-transparent pointer-events-none" />

      <div className="relative max-w-3xl mx-auto py-16 px-4 sm:px-6 lg:px-8">
        {/* En-tête */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={fadeUp}
          className="text-center mb-12"
        >
          <h1 className="text-4xl md:text-5xl font-bold tracking-tight text-[#0F1C2E]">
            Démarrez votre projet
          </h1>
          <p className="mt-4 text-lg text-gray-500 max-w-lg mx-auto">
            Remplissez ce formulaire en quelques minutes et recevez une
            proposition adaptée à votre projet.
          </p>
        </motion.div>

        {/* Formulaire ou message de succès */}
        {!submitted ? (
          <motion.form
            onSubmit={handleSubmit}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={{
              hidden: {},
              visible: { transition: { staggerChildren: 0.08 } },
            }}
            className="space-y-8 bg-white border border-gray-100 rounded-2xl p-6 md:p-10 shadow-sm"
          >
            {/* Étape 1 : Détails du projet */}
            <motion.div variants={fadeUp} className="space-y-5">
              <h2 className="text-xl font-bold text-[#0F1C2E] flex items-center gap-2">
                <Home className="w-5 h-5 text-[#C6A96B]" />
                Votre projet
              </h2>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                {/* Type de projet */}
                <div>
                  <label
                    htmlFor="projectType"
                    className="block text-sm font-medium text-gray-700 mb-1"
                  >
                    Type de projet <span className="text-[#de1f24]">*</span>
                  </label>
                  <select
                    id="projectType"
                    name="projectType"
                    required
                    value={form.projectType}
                    onChange={handleChange}
                    className="w-full px-4 py-3 rounded-xl border border-gray-200 bg-gray-50 focus:bg-white focus:border-[#C6A96B] focus:ring-2 focus:ring-[#C6A96B]/20 outline-none transition-all appearance-none"
                  >
                    <option value="" disabled>
                      Sélectionnez...
                    </option>
                    <option value="Modélisation 3D">Modélisation 3D</option>
                    <option value="Permis de construire">
                      Permis de construire
                    </option>
                    <option value="Déclaration préalable">
                      Déclaration préalable
                    </option>
                    <option value="Autre">Autre</option>
                  </select>
                </div>

                {/* Surface approximative */}
                <div>
                  <label
                    htmlFor="surface"
                    className="block text-sm font-medium text-gray-700 mb-1"
                  >
                    Surface approximative (m²)
                  </label>
                  <div className="relative">
                    <input
                      type="number"
                      id="surface"
                      name="surface"
                      value={form.surface}
                      onChange={handleChange}
                      placeholder="ex: 120"
                      className="w-full pl-4 pr-10 py-3 rounded-xl border border-gray-200 bg-gray-50 focus:bg-white focus:border-[#C6A96B] focus:ring-2 focus:ring-[#C6A96B]/20 outline-none transition-all"
                    />
                    <Ruler className="absolute right-3 top-3.5 w-5 h-5 text-gray-400" />
                  </div>
                </div>
              </div>

              {/* Adresse du terrain - séparée en 3 champs */}
              <div className="space-y-4">
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Adresse du terrain
                </label>

                <div className="relative">
                  <input
                    type="text"
                    id="street"
                    name="street"
                    value={form.street}
                    onChange={handleChange}
                    placeholder="Numéro et nom de rue"
                    className="w-full pl-4 pr-10 py-3 rounded-xl border border-gray-200 bg-gray-50 focus:bg-white focus:border-[#C6A96B] focus:ring-2 focus:ring-[#C6A96B]/20 outline-none transition-all"
                  />
                  <MapPin className="absolute right-3 top-3.5 w-5 h-5 text-gray-400" />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <input
                    type="text"
                    id="postalCode"
                    name="postalCode"
                    value={form.postalCode}
                    onChange={handleChange}
                    placeholder="Code postal"
                    className="w-full px-4 py-3 rounded-xl border border-gray-200 bg-gray-50 focus:bg-white focus:border-[#C6A96B] focus:ring-2 focus:ring-[#C6A96B]/20 outline-none transition-all"
                  />
                  <input
                    type="text"
                    id="city"
                    name="city"
                    value={form.city}
                    onChange={handleChange}
                    placeholder="Ville"
                    className="w-full px-4 py-3 rounded-xl border border-gray-200 bg-gray-50 focus:bg-white focus:border-[#C6A96B] focus:ring-2 focus:ring-[#C6A96B]/20 outline-none transition-all"
                  />
                </div>
              </div>

              {/* Description du projet */}
              <div>
                <label
                  htmlFor="description"
                  className="block text-sm font-medium text-gray-700 mb-1"
                >
                  Description du projet
                </label>
                <textarea
                  id="description"
                  name="description"
                  rows={4}
                  value={form.description}
                  onChange={handleChange}
                  placeholder="Décrivez ce que vous souhaitez construire ou modifier..."
                  className="w-full px-4 py-3 rounded-xl border border-gray-200 bg-gray-50 focus:bg-white focus:border-[#C6A96B] focus:ring-2 focus:ring-[#C6A96B]/20 outline-none transition-all resize-none"
                />
              </div>
            </motion.div>

            {/* Étape 2 : Vos coordonnées */}
            <motion.div
              variants={fadeUp}
              className="space-y-5 pt-4 border-t border-gray-100"
            >
              <h2 className="text-xl font-bold text-[#0F1C2E] flex items-center gap-2">
                <FileText className="w-5 h-5 text-[#C6A96B]" />
                Vos coordonnées
              </h2>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label
                    htmlFor="name"
                    className="block text-sm font-medium text-gray-700 mb-1"
                  >
                    Nom complet <span className="text-[#de1f24]">*</span>
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    required
                    value={form.name}
                    onChange={handleChange}
                    placeholder="Jean Dupont"
                    className="w-full px-4 py-3 rounded-xl border border-gray-200 bg-gray-50 focus:bg-white focus:border-[#C6A96B] focus:ring-2 focus:ring-[#C6A96B]/20 outline-none transition-all"
                  />
                </div>
                <div>
                  <label
                    htmlFor="email"
                    className="block text-sm font-medium text-gray-700 mb-1"
                  >
                    Email <span className="text-[#de1f24]">*</span>
                  </label>
                  <div className="relative">
                    <input
                      type="email"
                      id="email"
                      name="email"
                      required
                      value={form.email}
                      onChange={handleChange}
                      placeholder="jean@exemple.com"
                      className="w-full pl-4 pr-10 py-3 rounded-xl border border-gray-200 bg-gray-50 focus:bg-white focus:border-[#C6A96B] focus:ring-2 focus:ring-[#C6A96B]/20 outline-none transition-all"
                    />
                    <Mail className="absolute right-3 top-3.5 w-5 h-5 text-gray-400" />
                  </div>
                </div>
              </div>

              <div>
                <label
                  htmlFor="phone"
                  className="block text-sm font-medium text-gray-700 mb-1"
                >
                  Téléphone
                </label>
                <div className="relative">
                  <input
                    type="tel"
                    id="phone"
                    name="phone"
                    value={form.phone}
                    onChange={handleChange}
                    placeholder="06 12 34 56 78"
                    className="w-full pl-4 pr-10 py-3 rounded-xl border border-gray-200 bg-gray-50 focus:bg-white focus:border-[#C6A96B] focus:ring-2 focus:ring-[#C6A96B]/20 outline-none transition-all"
                  />
                  <Phone className="absolute right-3 top-3.5 w-5 h-5 text-gray-400" />
                </div>
              </div>

              {/* Consentement */}
              <div className="flex items-start gap-2 mt-2">
                <input
                  type="checkbox"
                  id="consent"
                  name="consent"
                  required
                  checked={form.consent}
                  onChange={handleChange}
                  className="mt-1 accent-[#C6A96B]"
                />
                <label htmlFor="consent" className="text-sm text-gray-600">
                  J&apos;accepte que mes données soient utilisées pour me
                  recontacter dans le cadre de ce projet.{" "}
                  <a
                    href="/confidentialite"
                    className="underline text-[#C6A96B] hover:text-[#0F1C2E]"
                  >
                    Politique de confidentialité
                  </a>
                </label>
              </div>
            </motion.div>

            {/* Bouton de soumission */}
            <motion.div variants={fadeUp} className="pt-2">
              <button
                type="submit"
                className="w-full inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full bg-[#0F1C2E] text-white font-medium shadow-lg shadow-[#0F1C2E]/10 hover:bg-[#0F1C2E]/90 transition-all"
              >
                <Send className="w-4 h-4" />
                Envoyer ma demande
              </button>
              <p className="mt-2 text-xs text-gray-400 text-center">
                Réponse sous 24h ouvrées
              </p>
            </motion.div>
          </motion.form>
        ) : (
          /* Message de confirmation */
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="bg-[#F6EDE4]/30 border border-[#F6EDE4] rounded-3xl p-10 md:p-14 text-center"
          >
            <CheckCircle className="w-16 h-16 text-[#C6A96B] mx-auto mb-6" />
            <h2 className="text-2xl md:text-3xl font-bold text-[#0F1C2E] mb-3">
              Votre projet est bien enregistré !
            </h2>
            <p className="text-gray-600 max-w-md mx-auto mb-6">
              Nous analysons vos informations et reviendrons vers vous dans les
              24 heures ouvrées avec une proposition personnalisée.
            </p>
            <Link
              href="/"
              className="inline-block px-6 py-3 rounded-full bg-white border border-[#C6A96B] text-[#0F1C2E] font-medium hover:bg-[#F6EDE4]/20 transition-colors"
            >
              Retour à l&apos;accueil
            </Link>
          </motion.div>
        )}
      </div>
    </main>
  );
}
