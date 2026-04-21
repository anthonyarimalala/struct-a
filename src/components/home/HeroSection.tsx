"use client";

import { useEffect, useState } from "react";

export default function HeroSection() {
  const [isReady, setIsReady] = useState(false);

  useEffect(() => {
    const timer = window.setTimeout(() => setIsReady(true), 80);
    return () => window.clearTimeout(timer);
  }, []);

  return (
    <section className="relative flex min-h-screen items-center overflow-hidden">
      <div
        className="hero-bg-motion absolute inset-0"
        style={{
          backgroundImage:
            "url('https://images.unsplash.com/photo-1503387762-592deb58ef4e?w=1600')",
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      />
      <div className="absolute inset-0 bg-gradient-to-b from-[rgba(15,28,46,0.65)] to-[rgba(19,14,15,0.3)]" />

      <div className="relative z-10 mx-auto w-full max-w-7xl px-6 pt-24 md:pt-28">
        <div className="max-w-3xl">
          <p
            className={`reveal inline-flex rounded-full border border-[#C6A96B] bg-[rgba(198,169,107,0.2)] px-4 py-2 text-xs font-medium tracking-wide text-[#C6A96B] ${
              isReady ? "reveal-active" : ""
            }`}
            style={{ animationDelay: "0.2s" }}
          >
            Votre Partenaire Maîtrise d'Œuvre
          </p>

          <h1
            className={`reveal mt-6 text-5xl font-semibold leading-tight text-[#fdfdfd] sm:text-6xl lg:text-7xl ${
              isReady ? "reveal-active" : ""
            }`}
            style={{ animationDelay: "0.5s" }}
          >
            Concrétisez votre projet de construction
          </h1>

          <p
            className={`reveal mt-6 max-w-2xl text-lg leading-relaxed text-white/80 sm:text-xl ${
              isReady ? "reveal-active" : ""
            }`}
            style={{ animationDelay: "0.8s" }}
          >
            De la conception des plans à l'obtention du permis de construire, nous vous accompagnons à chaque étape.
          </p>

          <div
            className={`reveal mt-10 flex flex-col gap-3 sm:flex-row ${isReady ? "reveal-active" : ""}`}
            style={{ animationDelay: "1.1s" }}
          >
            <a
              href="#contact"
              className="rounded-md border border-[#de1f24] bg-[#de1f24] px-6 py-3 text-center text-sm font-semibold text-[#fdfdfd] transition hover:bg-[#b9191d]"
            >
              Démarrer mon projet →
            </a>
            <a
              href="#services"
              className="rounded-md border border-[#fdfdfd] bg-transparent px-6 py-3 text-center text-sm font-semibold text-[#fdfdfd] transition hover:bg-white/10"
            >
              Découvrir nos services
            </a>
          </div>
        </div>
      </div>

      <div className="absolute bottom-8 left-1/2 z-10 -translate-x-1/2 text-center text-white/60">
        <p className="text-[11px] uppercase tracking-[0.2em]">Découvrir</p>
        <svg viewBox="0 0 24 24" className="scroll-bounce mx-auto mt-2 h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
          <path d="m6 9 6 6 6-6" />
        </svg>
      </div>
    </section>
  );
}
