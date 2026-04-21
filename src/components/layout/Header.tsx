"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";

interface ServiceItem {
  id: string;
  label: string;
  icon: React.ReactNode;
}

const serviceItems: ServiceItem[] = [
  {
    id: "conception-plans",
    label: "Conception de Plans",
    icon: (
      <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
        <path d="M3 20V7l9-4 9 4v13" />
        <path d="M9 20v-6h6v6" />
      </svg>
    ),
  },
  {
    id: "permis-construire",
    label: "Permis de Construire",
    icon: (
      <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
        <path d="M7 3h8l4 4v14H7z" />
        <path d="M15 3v4h4" />
        <path d="M10 13h6M10 17h6" />
      </svg>
    ),
  },
  {
    id: "declaration-prealable",
    label: "Déclaration Préalable",
    icon: (
      <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
        <path d="M5 4h14v16H5z" />
        <path d="M8 8h8M8 12h8M8 16h5" />
      </svg>
    ),
  },
];

const navItems: Array<{ id: string; label: string }> = [
  { id: "comment-ca-marche", label: "Comment ça marche ?" },
  { id: "realisations", label: "Réalisations" },
  { id: "tarifs", label: "Tarifs" },
];

export default function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isServicesOpenMobile, setIsServicesOpenMobile] = useState(false);
  const [isServicesOpenDesktop, setIsServicesOpenDesktop] = useState(false);

  useEffect(() => {
    const onScroll = () => setIsScrolled(window.scrollY > 60);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = isMenuOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [isMenuOpen]);

  const scrollToId = (id: string) => {
    const target = document.getElementById(id);
    if (target) {
      target.scrollIntoView({ behavior: "smooth", block: "start" });
    }
    setIsMenuOpen(false);
    setIsServicesOpenMobile(false);
    setIsServicesOpenDesktop(false);
  };

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 h-16 transition-all duration-300 md:h-[72px] ${
        isScrolled
          ? "bg-[#0F1C2E]/[0.92] shadow-[0_10px_35px_rgba(0,0,0,0.22)] backdrop-blur-md"
          : "bg-[#0F1C2E]/10 backdrop-blur-[2px]"
      }`}
    >
      <div className="mx-auto hidden h-full max-w-7xl items-center px-6 md:flex">
        <Link href="/" aria-label="Retour à l'accueil" className="shrink-0">
          <Image src="/logo-struct-a.ico" alt="Logo Struct-A" width={48} height={48} priority className="h-12 w-12" />
        </Link>

        <nav className="ml-10 flex items-center gap-8">
          <div
            className="group relative"
            onMouseEnter={() => setIsServicesOpenDesktop(true)}
            onMouseLeave={() => setIsServicesOpenDesktop(false)}
          >
            <button
              type="button"
              onClick={() => scrollToId("services")}
              className="nav-underline inline-flex items-center gap-1 text-[15px] font-medium text-[#fdfdfd]"
            >
              Nos Services
              <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="1.9" aria-hidden="true">
                <path d="m6 9 6 6 6-6" />
              </svg>
            </button>

            <div
              className={`absolute left-0 top-full mt-3 w-72 rounded-xl border border-white/10 bg-[#0F1C2E] p-2 shadow-xl transition-all duration-300 ${
                isServicesOpenDesktop ? "translate-y-0 opacity-100" : "pointer-events-none -translate-y-2 opacity-0"
              }`}
            >
              {serviceItems.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => scrollToId(item.id)}
                  className="flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-left text-sm text-[#fdfdfd] transition hover:bg-white/10"
                >
                  <span className="text-[#C6A96B]">{item.icon}</span>
                  <span>{item.label}</span>
                </button>
              ))}
            </div>
          </div>

          {navItems.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => scrollToId(item.id)}
              className="nav-underline text-[15px] font-medium text-[#fdfdfd]"
            >
              {item.label}
            </button>
          ))}
        </nav>

        <div className="ml-auto flex items-center gap-3">
          <button
            type="button"
            onClick={() => scrollToId("contact")}
            className="rounded-md border border-[#fdfdfd] bg-[#fdfdfd] px-5 py-2.5 text-sm font-semibold text-[#0F1C2E] transition hover:bg-[#F6EDE4]"
          >
            Contact
          </button>
          <button
            type="button"
            onClick={() => scrollToId("contact")}
            className="rounded-md border border-[#310207] bg-[#310207] px-5 py-2.5 text-sm font-semibold text-[#fdfdfd] transition hover:border-[#de1f24] hover:bg-[#de1f24]"
          >
            Démarrer mon projet
          </button>
        </div>
      </div>

      <div className="relative flex h-full items-center justify-between px-4 md:hidden">
        <Link href="/" aria-label="Retour à l'accueil" className="shrink-0">
          <Image src="/logo-struct-a.ico" alt="Logo Struct-A" width={44} height={44} priority className="h-10 w-10" />
        </Link>

        <button
          type="button"
          onClick={() => setIsMenuOpen((prev) => !prev)}
          aria-label="Ouvrir le menu"
          className="absolute left-1/2 -translate-x-1/2 p-2"
        >
          <span className="relative block h-5 w-6">
            <span
              className={`absolute left-0 top-0 block h-0.5 w-6 bg-[#fdfdfd] transition ${isMenuOpen ? "translate-y-2 rotate-45" : ""}`}
            />
            <span className={`absolute left-0 top-2 block h-0.5 w-6 bg-[#fdfdfd] transition ${isMenuOpen ? "opacity-0" : ""}`} />
            <span
              className={`absolute left-0 top-4 block h-0.5 w-6 bg-[#fdfdfd] transition ${isMenuOpen ? "-translate-y-2 -rotate-45" : ""}`}
            />
          </span>
        </button>

        <div className="flex items-center gap-2">
          <a
            href="tel:+33123456789"
            aria-label="Appeler Struct-A"
            className="grid h-9 w-9 place-items-center rounded-full bg-white/10 text-[#fdfdfd] transition hover:bg-[rgba(222,31,36,0.2)]"
          >
            <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
              <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6A19.79 19.79 0 0 1 2.12 4.18 2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.12.9.34 1.77.67 2.6a2 2 0 0 1-.45 2.11l-1.27 1.27a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.83.33 1.7.55 2.6.67A2 2 0 0 1 22 16.92z" />
            </svg>
          </a>
          <button
            type="button"
            onClick={() => scrollToId("contact")}
            aria-label="Prendre rendez-vous"
            className="grid h-9 w-9 place-items-center rounded-full bg-white/10 text-[#fdfdfd] transition hover:bg-[rgba(222,31,36,0.2)]"
          >
            <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
              <rect x="3" y="4" width="18" height="18" rx="2" />
              <path d="M16 2v4M8 2v4M3 10h18" />
            </svg>
          </button>
        </div>
      </div>

      <div
        className={`absolute left-0 right-0 top-16 z-40 bg-[#0F1C2E] transition-all duration-300 md:hidden ${
          isMenuOpen ? "translate-y-0 opacity-100" : "pointer-events-none -translate-y-full opacity-0"
        }`}
      >
        <div className="space-y-1 px-4 pb-6 pt-3">
          <div className="border-b border-white/10 py-3">
            <div className="flex items-center justify-between">
              <button type="button" onClick={() => scrollToId("services")} className="text-base font-medium text-[#fdfdfd]">
                Nos Services
              </button>
              <button
                type="button"
                onClick={() => setIsServicesOpenMobile((prev) => !prev)}
                aria-label="Déplier les services"
                className="p-1 text-[#fdfdfd]"
              >
                <svg
                  viewBox="0 0 24 24"
                  className={`h-4 w-4 transition ${isServicesOpenMobile ? "rotate-180" : ""}`}
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.9"
                  aria-hidden="true"
                >
                  <path d="m6 9 6 6 6-6" />
                </svg>
              </button>
            </div>

            {isServicesOpenMobile && (
              <div className="mt-3 rounded-lg bg-white/5 px-2 py-2">
                {serviceItems.map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => scrollToId(item.id)}
                    className="flex w-full items-center gap-3 rounded-md px-3 py-2 text-left text-sm text-[#fdfdfd] transition hover:bg-white/10"
                  >
                    <span className="text-[#C6A96B]">{item.icon}</span>
                    <span>{item.label}</span>
                  </button>
                ))}
              </div>
            )}
          </div>

          {navItems.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => scrollToId(item.id)}
              className="w-full border-b border-white/10 py-3 text-left text-base font-medium text-[#fdfdfd]"
            >
              {item.label}
            </button>
          ))}

          <div className="grid gap-3 pt-4">
            <button
              type="button"
              onClick={() => scrollToId("contact")}
              className="rounded-md border border-[#fdfdfd] bg-[#fdfdfd] px-5 py-2.5 text-sm font-semibold text-[#0F1C2E]"
            >
              Contact
            </button>
            <button
              type="button"
              onClick={() => scrollToId("contact")}
              className="rounded-md border border-[#310207] bg-[#310207] px-5 py-2.5 text-sm font-semibold text-[#fdfdfd]"
            >
              Démarrer mon projet
            </button>
          </div>
        </div>
      </div>
    </header>
  );
}
