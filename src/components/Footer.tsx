"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { Phone, Mail, MapPin } from "lucide-react";

// --- Icônes Sociales en SVG (Remplacement de Lucide) ---
const FacebookIcon = () => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="20"
    height="20"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
  </svg>
);

const LinkedinIcon = () => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="20"
    height="20"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
    <rect width="4" height="12" x="2" y="9" />
    <circle cx="4" cy="4" r="2" />
  </svg>
);

// ─── Données ──────────────────────────────────────────────────────────────────

const EXPLORER_LINKS = [
  { title: "Nos Services", href: "/#conception" },
  { title: "Comment ça marche ?", href: "/#comment-ca-marche" },
  { title: "Réalisations", href: "/#realisations" },
  { title: "Tarifs", href: "/#tarifs" },
];

const CONTACT_INFO = [
  { icon: Phone, text: "+261 38 08 200 92", href: "tel:+261380820092" },
  {
    icon: Mail,
    text: "rijaleova@gmail.com",
    href: "mailto:rijaleova@gmail.com",
  },
  {
    icon: MapPin,
    text: "Lot C 156 E Andranomena, Antananarivo 101, Madagascar",
    href: "#",
  },
];

const SOCIAL_LINKS = [
  { icon: FacebookIcon, href: "#", label: "Facebook" },
  { icon: LinkedinIcon, href: "#", label: "LinkedIn" },
  { icon: Mail, href: "mailto:rijaleova@gmail.com", label: "Email" },
];

// ─── Styles ──────────────────────────────────────────────────────────────────

const SECTION_TITLE_CLASS =
  "text-[#ff3131] font-bold text-sm uppercase tracking-widest mb-6";
const LINK_CLASS =
  "text-[#9ca3af] hover:text-white transition-colors text-[15px]";

export default function Footer() {
  return (
    <footer className="bg-[#0F1C2E] text-[#9ca3af] border-t border-[#1f2937]/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12">
          {/* Logo & Description */}
          <div className="space-y-6 max-w-sm">
            <Link href="/">
              {/* <Image src="/struct-a/logont.jpeg" alt="Logo" width={160} height={70} className="h-12 w-auto object-contain" /> */}
              <Image
                src="/struct-a/logont.jpeg"
                alt="Logo"
                width={160}
                height={48} // correspond à h-12 (48px Tailwind)
                className="h-12 w-auto object-contain"
                priority // ← ajoutez priority, le footer est parfois visible au chargement
              />
            </Link>
            <p className="text-sm leading-relaxed">
              Bâtiment, génie civil, ouvrages métalliques et bois, aménagements
              paysagers, études et ingénierie.
            </p>
          </div>

          {/* Contact */}
          <div>
            <h3 className={SECTION_TITLE_CLASS}>CONTACT</h3>
            <ul className="space-y-5">
              {CONTACT_INFO.map((item, index) => (
                <li key={index} className="flex items-start gap-3.5">
                  <item.icon className="w-5 h-5 text-[#ff3131] shrink-0 mt-0.5" />
                  <a
                    href={item.href}
                    className="hover:text-white transition-colors text-[15px]"
                  >
                    {item.text}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Explorer & CTA */}
          <div className="space-y-10">
            <div>
              <h3 className={SECTION_TITLE_CLASS}>EXPLORER</h3>
              <ul className="space-y-3">
                {EXPLORER_LINKS.map((link) => (
                  <li key={link.href}>
                    <Link href={link.href} className={LINK_CLASS}>
                      {link.title}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <motion.div whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.98 }}>
              <Link
                href="/#demarrer"
                className="inline-flex items-center gap-2 px-7 py-3 text-white font-bold text-sm rounded-full shadow-[0_10px_25px_-5px_rgba(255,49,49,0.5)]"
                style={{
                  background:
                    "linear-gradient(135deg, #ff3131 0%, #d42020 100%)",
                }}
              >
                Démarrer mon projet
              </Link>
            </motion.div>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-[#1f2937]/50 bg-[#0F1C2E] py-6 px-4">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex gap-3">
            {SOCIAL_LINKS.map((social, i) => (
              <a
                key={i}
                href={social.href}
                className="w-10 h-10 flex items-center justify-center rounded-full bg-[#111827] border border-[#1f2937] hover:bg-[#ff3131] hover:text-white transition-all"
              >
                <social.icon />
              </a>
            ))}
          </div>
          <p className="text-sm text-[#6b7280]">
            © 2026 STRUCT-ARCH. Tous droits réservés.
          </p>
          <div className="flex gap-6 text-sm text-[#6b7280]">
            <Link href="/mentions" className="hover:text-white">
              Mentions légales
            </Link>
            <Link href="/confidentialite" className="hover:text-white">
              Confidentialité
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
