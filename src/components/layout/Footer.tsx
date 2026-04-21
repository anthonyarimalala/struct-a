import Image from "next/image";
import Link from "next/link";

interface FooterLink {
  label: string;
  target: string;
}

const explorerLinks: FooterLink[] = [
  { label: "Conception de Plans", target: "#conception-plans" },
  { label: "Permis de Construire", target: "#permis-construire" },
  { label: "Déclaration Préalable", target: "#declaration-prealable" },
  { label: "Comment ça marche ?", target: "#comment-ca-marche" },
  { label: "Réalisations", target: "#realisations" },
  { label: "Tarifs", target: "#tarifs" },
];

export default function Footer() {
  return (
    <footer id="contact" className="border-t-2 border-[#C6A96B] bg-[#0F1C2E] text-[#fdfdfd]">
      <div className="mx-auto grid max-w-7xl grid-cols-1 gap-10 px-6 py-16 sm:grid-cols-2 lg:grid-cols-4">
        <div>
          <Link href="/" className="inline-flex items-center gap-3">
            <Image src="/logo-struct-a.ico" alt="Logo Struct-A" width={48} height={48} className="h-12 w-12" />
            <span className="text-lg font-semibold">Struct-A</span>
          </Link>
          <p className="mt-4 max-w-xs text-sm leading-6 text-white/70">
            Agence de maîtrise d'oeuvre dédiée à la conception de plans et aux démarches de permis de construire.
          </p>
        </div>

        <div>
          <h3 className="text-xs font-semibold uppercase tracking-[0.22em] text-[#C6A96B]">Contact</h3>
          <ul className="mt-4 space-y-3 text-sm text-white/85">
            <li className="flex items-start gap-3">
              <svg viewBox="0 0 24 24" className="mt-0.5 h-4 w-4 shrink-0 text-[#C6A96B]" fill="none" stroke="currentColor" strokeWidth="1.9" aria-hidden="true">
                <path d="M12 22s7-4.35 7-11a7 7 0 1 0-14 0c0 6.65 7 11 7 11z" />
                <circle cx="12" cy="11" r="2.6" />
              </svg>
              <span>10 Rue des Architectes, 75000 Paris</span>
            </li>
            <li className="flex items-center gap-3">
              <svg viewBox="0 0 24 24" className="h-4 w-4 shrink-0 text-[#C6A96B]" fill="none" stroke="currentColor" strokeWidth="1.9" aria-hidden="true">
                <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6A19.79 19.79 0 0 1 2.12 4.18 2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.12.9.34 1.77.67 2.6a2 2 0 0 1-.45 2.11l-1.27 1.27a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.83.33 1.7.55 2.6.67A2 2 0 0 1 22 16.92z" />
              </svg>
              <a href="tel:+33123456789" className="transition hover:text-[#C6A96B]">
                +33 1 23 45 67 89
              </a>
            </li>
            <li className="flex items-center gap-3">
              <svg viewBox="0 0 24 24" className="h-4 w-4 shrink-0 text-[#C6A96B]" fill="none" stroke="currentColor" strokeWidth="1.9" aria-hidden="true">
                <path d="M4 5h16v14H4z" />
                <path d="m4 7 8 6 8-6" />
              </svg>
              <a href="mailto:contact@struct-a.fr" className="transition hover:text-[#C6A96B]">
                contact@struct-a.fr
              </a>
            </li>
            <li className="flex items-center gap-3">
              <svg viewBox="0 0 24 24" className="h-4 w-4 shrink-0 text-[#C6A96B]" fill="none" stroke="currentColor" strokeWidth="1.9" aria-hidden="true">
                <path d="M19.05 4.94A9.9 9.9 0 0 0 12 2 10 10 0 0 0 3.34 17L2 22l5.17-1.35A10 10 0 1 0 19.05 4.94z" />
                <path d="M8.6 9.2c.2-.5.4-.5.6-.5h.5c.2 0 .5 0 .6.4l.4 1c.1.2.1.5 0 .7l-.4.6c-.1.2-.1.4.1.6.3.5.8 1 1.4 1.4.2.2.4.2.6.1l.6-.4c.2-.1.5-.1.7 0l1 .4c.4.1.4.4.4.6v.5c0 .2 0 .4-.5.6-.4.2-1 .4-1.6.2-1.6-.4-3.4-2.2-3.8-3.8-.2-.6 0-1.2.2-1.6z" />
              </svg>
              <a href="https://wa.me/33123456789" className="transition hover:text-[#C6A96B]">
                WhatsApp
              </a>
            </li>
          </ul>
        </div>

        <div>
          <h3 className="text-xs font-semibold uppercase tracking-[0.22em] text-[#C6A96B]">Explorer</h3>
          <ul className="mt-4 space-y-2 text-sm text-white/80">
            {explorerLinks.map((link) => (
              <li key={link.target}>
                <a href={link.target} className="transition hover:text-[#C6A96B]">
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="text-xs font-semibold uppercase tracking-[0.22em] text-[#C6A96B]">Nous suivre</h3>
          <div className="mt-4 flex flex-wrap gap-3">
            <a
              href="#"
              aria-label="Facebook"
              className="grid h-10 w-10 place-items-center rounded-full bg-[rgba(198,169,107,0.15)] transition hover:bg-[#de1f24]"
            >
              <svg viewBox="0 0 24 24" className="h-4 w-4" fill="currentColor" aria-hidden="true">
                <path d="M13.5 9H16V6h-2.5C10.5 6 9 7.8 9 10.5V13H7v3h2v5h3v-5h3l.5-3H12v-2.5c0-.9.4-1.5 1.5-1.5z" />
              </svg>
            </a>
            <a
              href="#"
              aria-label="LinkedIn"
              className="grid h-10 w-10 place-items-center rounded-full bg-[rgba(198,169,107,0.15)] transition hover:bg-[#de1f24]"
            >
              <svg viewBox="0 0 24 24" className="h-4 w-4" fill="currentColor" aria-hidden="true">
                <path d="M6.7 8.4a1.9 1.9 0 1 1 0-3.8 1.9 1.9 0 0 1 0 3.8zM5 10h3.4v9H5zM10.4 10h3.2v1.3h.1c.4-.8 1.5-1.6 3.1-1.6 3.3 0 3.9 2.1 3.9 4.9v4.4h-3.4v-3.9c0-.9 0-2.1-1.3-2.1s-1.5 1-1.5 2v4h-3.4z" />
              </svg>
            </a>
            <a
              href="mailto:contact@struct-a.fr"
              aria-label="Email"
              className="grid h-10 w-10 place-items-center rounded-full bg-[rgba(198,169,107,0.15)] transition hover:bg-[#de1f24]"
            >
              <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                <rect x="3" y="5" width="18" height="14" rx="2" />
                <path d="m4 7 8 6 8-6" />
              </svg>
            </a>
            <a
              href="https://wa.me/33123456789"
              aria-label="WhatsApp"
              className="grid h-10 w-10 place-items-center rounded-full bg-[rgba(198,169,107,0.15)] transition hover:bg-[#de1f24]"
            >
              <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                <path d="M20.5 12a8.5 8.5 0 1 1-15.5 4.8L4 21l4.4-1A8.5 8.5 0 0 1 20.5 12z" />
                <path d="M9.1 8.8c.2-.3.4-.3.6-.3h.5c.2 0 .4 0 .5.3l.4 1c.1.2.1.4 0 .6l-.4.6c-.1.2-.1.3 0 .5.3.5.8 1 1.3 1.3.2.1.3.1.5 0l.6-.4c.2-.1.4-.1.6 0l1 .4c.3.1.3.3.3.5v.4c0 .2 0 .4-.3.6-.5.2-1.1.4-1.7.2-1.5-.4-3.2-2-3.6-3.6-.2-.6 0-1.2.2-1.7z" />
              </svg>
            </a>
          </div>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-2 px-6 py-4 text-[13px] text-white/50 sm:flex-row sm:items-center">
          <span>© 2025 Struct-A. Tous droits réservés.</span>
          <div className="flex items-center gap-2">
            <a href="#" className="transition hover:text-[#C6A96B]">
              Mentions légales
            </a>
            <span>·</span>
            <a href="#" className="transition hover:text-[#C6A96B]">
              Politique de confidentialité
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
