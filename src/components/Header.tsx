"use client";

import Image from "next/image";
import Link from "next/link";
import {
  motion,
  AnimatePresence,
  useScroll,
  useMotionValueEvent,
} from "framer-motion";
import { useState, useRef, useEffect } from "react";
import {
  ChevronDown,
  FileText,
  ClipboardCheck,
  Rocket,
  PenTool,
  Phone,
  Box,
  HelpCircle,
} from "lucide-react";

// ─── Types ────────────────────────────────────────────────────────────────────

interface NavLink {
  title: string;
  href: string;
}

interface Service extends NavLink {
  icon: React.ElementType;
}

// ─── Données ──────────────────────────────────────────────────────────────────

const SERVICES: Service[] = [
  { title: "Modélisation 3D", href: "/services#modelisation", icon: Box },
  { title: "Conception de Plans", href: "/services#conception", icon: PenTool },
  { title: "Déclaration Préalable", href: "/services#declaration", icon: ClipboardCheck },
  { title: "Permis de Construire", href: "/services#permis", icon: FileText },
  { title: "Comment ça marche?", href: "/services#comment-ca-marche", icon: HelpCircle },
];

const NAV_LINKS: NavLink[] = [
  { title: "Réalisations", href: "/realisations" },
  // { title: "Tarifs", href: "/tarifs" },
];

// ─── Variants Framer Motion ───────────────────────────────────────────────────

const collapseVariants = {
  hidden: { opacity: 0, height: 0 },
  visible: {
    opacity: 1,
    height: "auto",
    transition: { duration: 0.3, ease: "easeInOut" },
  },
  exit: {
    opacity: 0,
    height: 0,
    transition: { duration: 0.25, ease: "easeInOut" },
  },
} as const;

// Dropdown desktop
const dropdownVariants = {
  hidden: { opacity: 0, y: -8, scale: 0.97 },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { duration: 0.2, ease: "easeOut" },
  },
  exit: {
    opacity: 0,
    y: -8,
    scale: 0.97,
    transition: { duration: 0.15, ease: "easeIn" },
  },
} as const;

// Stagger pour les items de la liste
const itemVariants = {
  hidden: { opacity: 0, x: -8 },
  visible: (i: number) => ({
    opacity: 1,
    x: 0,
    transition: { delay: i * 0.05, duration: 0.2 },
  }),
};

// Hamburger
const topLineVariants = {
  closed: { rotate: 0, y: 0 },
  open: { rotate: 45, y: 8 },
};
const middleLineVariants = {
  closed: { opacity: 1 },
  open: { opacity: 0 },
};
const bottomLineVariants = {
  closed: { rotate: 0, y: 0 },
  open: { rotate: -45, y: -8 },
};

// ─── Styles partagés ──────────────────────────────────────────────────────────

const NAV_LINK_CLASS =
  "relative group py-2 text-[#4b5563] font-medium transition-colors hover:text-[#111827] flex items-center gap-1";

const UNDERLINE_CLASS =
  "absolute bottom-0 left-0 w-0 h-0.5 bg-[#ff3131] transition-all duration-300 group-hover:w-full";

// ─── Composant ────────────────────────────────────────────────────────────────

export default function Header() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isMobileServicesOpen, setIsMobileServicesOpen] = useState(false);
  const [isDesktopServicesOpen, setIsDesktopServicesOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const { scrollY } = useScroll();

  const desktopDropdownRef = useRef<HTMLDivElement>(null);

  useMotionValueEvent(scrollY, "change", (latest) => {
    if (latest > 50) {
      setIsScrolled(true);
    } else {
      setIsScrolled(false);
    }
  });

  useEffect(() => {
    function handleClickOutside(e: MouseEvent) {
      if (
        desktopDropdownRef.current &&
        !desktopDropdownRef.current.contains(e.target as Node)
      ) {
        setIsDesktopServicesOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  function closeMobileMenu() {
    setIsMobileMenuOpen(false);
    setIsMobileServicesOpen(false);
  }

  return (
    <header
      className={`fixed w-full z-50 transition-all duration-300 ${
        isScrolled
          ? "bg-white/70 backdrop-blur-lg border-b border-[#e5e7eb] shadow-sm py-2"
          : "bg-white border-b border-transparent py-4"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* ── Logo ─────────────────────────────────────────────────────── */}

          <Link
            href="/"
            className="flex items-center hover:opacity-80 transition-opacity"
          >
            <Image
              src="/struct-a/logo_b.png"
              alt="Logo STRUCT-A"
              width={1275}
              height={425}
              priority
              className="h-12 w-auto object-contain"
            />
          </Link>

          {/* ── Hamburger (mobile/tablette) ───────────────────────────────── */}
          <div className="lg:hidden absolute left-1/2 -translate-x-1/2">
            <button
              onClick={() => setIsMobileMenuOpen((prev) => !prev)}
              aria-label={
                isMobileMenuOpen ? "Fermer le menu" : "Ouvrir le menu"
              }
              aria-expanded={isMobileMenuOpen}
              aria-controls="mobile-menu"
              className="w-10 h-10 flex flex-col items-center justify-center gap-1.5 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#ff3131] rounded"
            >
              <motion.span
                className="w-6 h-0.5 bg-[#4b5563] rounded-full block"
                variants={topLineVariants}
                animate={isMobileMenuOpen ? "open" : "closed"}
                transition={{ duration: 0.3 }}
              />
              <motion.span
                className="w-6 h-0.5 bg-[#4b5563] rounded-full block"
                variants={middleLineVariants}
                animate={isMobileMenuOpen ? "open" : "closed"}
                transition={{ duration: 0.3 }}
              />
              <motion.span
                className="w-6 h-0.5 bg-[#4b5563] rounded-full block"
                variants={bottomLineVariants}
                animate={isMobileMenuOpen ? "open" : "closed"}
                transition={{ duration: 0.3 }}
              />
            </button>
          </div>

          {/* ── Navigation Desktop ───────────────────────────────────────── */}
          <nav
            className="hidden lg:flex items-center space-x-8"
            aria-label="Navigation principale"
          >
            <Link key="/" href="/" className={NAV_LINK_CLASS}>
                Accueil
                <span className={UNDERLINE_CLASS} />
              </Link>
            {/* Dropdown Services avec grille 2 colonnes et centrage automatique */}
            <div
              ref={desktopDropdownRef}
              className="relative py-5"
              onMouseEnter={() => setIsDesktopServicesOpen(true)}
              onMouseLeave={() => setIsDesktopServicesOpen(false)}
            >
              <button
                className={NAV_LINK_CLASS}
                aria-haspopup="true"
                aria-expanded={isDesktopServicesOpen}
                aria-controls="desktop-services-menu"
                onClick={() => setIsDesktopServicesOpen((prev) => !prev)}
              >
                Nos Services
                <motion.span
                  animate={{ rotate: isDesktopServicesOpen ? 180 : 0 }}
                  transition={{ duration: 0.25 }}
                  className="inline-flex"
                >
                  <ChevronDown className="w-4 h-4" />
                </motion.span>
                <span className={UNDERLINE_CLASS} />
              </button>

              <AnimatePresence>
                {isDesktopServicesOpen && (
                  <motion.div
                    id="desktop-services-menu"
                    role="menu"
                    variants={dropdownVariants}
                    initial="hidden"
                    animate="visible"
                    exit="exit"
                    className="absolute left-1/2 -translate-x-1/2 top-full w-120 bg-white border border-[#e5e7eb] shadow-[0_20px_40px_-12px_rgba(0,0,0,0.15)] rounded-2xl overflow-hidden p-3"
                  >
                    <p className="px-4 py-2 text-[10px] font-bold uppercase tracking-wider text-[#9ca3af]">
                      Expertises &amp; Ingénierie
                    </p>
                    
                    {/* Grille 2 colonnes avec centrage automatique du dernier élément */}
                    <div className="grid grid-cols-2 gap-2">
                      {SERVICES.map((item, index) => {
                        const isLastOdd = SERVICES.length % 2 !== 0 && index === SERVICES.length - 1;
                        return (
                          <motion.div
                            key={item.href}
                            custom={index}
                            variants={itemVariants}
                            initial="hidden"
                            animate="visible"
                            role="none"
                            className={isLastOdd ? "col-span-2 flex justify-center" : ""}
                          >
                            <Link
                              href={item.href}
                              role="menuitem"
                              onClick={() => setIsDesktopServicesOpen(false)}
                              className={`flex flex-col items-center text-center px-4 py-4 text-sm text-[#4b5563] hover:bg-[#fff1f1] hover:text-[#ff3131] transition-all rounded-xl group/item ${
                                isLastOdd ? "w-1/2" : ""
                              }`}
                            >
                              <item.icon className="w-8 h-8 mb-2 text-[#ff3131] opacity-70 group-hover/item:opacity-100 transition-opacity" />
                              <span className="font-medium">{item.title}</span>
                            </Link>
                          </motion.div>
                        );
                      })}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            
            {/* Liens principaux */}
            {NAV_LINKS.map((link) => (
              <Link key={link.href} href={link.href} className={NAV_LINK_CLASS}>
                {link.title}
                <span className={UNDERLINE_CLASS} />
              </Link>
            ))}
          </nav>

          {/* ── Boutons CTA ──────────────────────────────────────────────── */}
          <div className="flex items-center space-x-3 sm:space-x-4">
            <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
              <Link
                href="/demarrer"
                className="px-4 sm:px-7 py-2.5 text-white font-bold text-sm transition-all flex items-center gap-2 rounded-md shadow-[0_10px_20px_-5px_rgba(255,49,49,0.4)]"
                style={{
                  background:
                    "linear-gradient(135deg, #ff3131 0%, #d42020 100%)",
                }}
              >
                <Rocket className="w-4 h-4" />
                <span className="hidden sm:inline">Démarrer mon projet</span>
              </Link>
            </motion.div>
          </div>
        </div>

        {/* ── Menu Mobile ──────────────────────────────────────────────────── */}
        <AnimatePresence>
          {isMobileMenuOpen && (
            <motion.div
              id="mobile-menu"
              variants={collapseVariants}
              initial="hidden"
              animate="visible"
              exit="exit"
              className="lg:hidden overflow-hidden border-t border-[#e5e7eb] bg-white"
            >
              <div className="py-4 space-y-3">
                {/* Services mobile avec grille 2 colonnes et centrage automatique */}
                <div className="px-4">
                  <button
                    onClick={() => setIsMobileServicesOpen((prev) => !prev)}
                    aria-expanded={isMobileServicesOpen}
                    aria-controls="mobile-services-menu"
                    aria-haspopup="true"
                    className="w-full flex items-center justify-between py-3 text-[#4b5563] font-medium hover:text-[#ff3131] transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#ff3131] rounded"
                  >
                    <span>Nos Services</span>
                    <motion.span
                      animate={{ rotate: isMobileServicesOpen ? 180 : 0 }}
                      transition={{ duration: 0.25 }}
                      className="inline-flex"
                    >
                      <ChevronDown className="w-4 h-4" />
                    </motion.span>
                  </button>

                  <AnimatePresence>
                    {isMobileServicesOpen && (
                      <motion.div
                        id="mobile-services-menu"
                        variants={collapseVariants}
                        initial="hidden"
                        animate="visible"
                        exit="exit"
                        className="overflow-hidden"
                      >
                        {/* Grille 2 colonnes pour mobile avec centrage */}
                        <div className="grid grid-cols-2 gap-2 mt-2">
                          {SERVICES.map((item, index) => {
                            const isLastOdd = SERVICES.length % 2 !== 0 && index === SERVICES.length - 1;
                            return (
                              <motion.div
                                key={item.href}
                                custom={index}
                                variants={itemVariants}
                                initial="hidden"
                                animate="visible"
                                className={isLastOdd ? "col-span-2 flex justify-center" : ""}
                              >
                                <Link
                                  href={item.href}
                                  onClick={closeMobileMenu}
                                  className={`flex flex-col items-center text-center px-3 py-4 text-sm text-[#4b5563] hover:bg-[#fff1f1] hover:text-[#ff3131] transition-all rounded-xl ${
                                    isLastOdd ? "w-1/2" : ""
                                  }`}
                                >
                                  <item.icon className="w-6 h-6 mb-2 text-[#ff3131] opacity-70" />
                                  <span className="text-xs">{item.title}</span>
                                </Link>
                              </motion.div>
                            );
                          })}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>

                {/* Séparateur */}
                <div className="h-px bg-[#e5e7eb]" role="separator" />

                {/* Liens principaux mobile */}
                <div className="px-4 space-y-1">
                  {NAV_LINKS.map((link, index) => (
                    <motion.div
                      key={link.href}
                      custom={index}
                      variants={itemVariants}
                      initial="hidden"
                      animate="visible"
                    >
                      <Link
                        href={link.href}
                        onClick={closeMobileMenu}
                        className="block px-4 py-3 text-sm text-[#4b5563] hover:bg-[#fff1f1] hover:text-[#ff3131] transition-all rounded-xl"
                      >
                        {link.title}
                      </Link>
                    </motion.div>
                  ))}
                </div>

                {/* CTA mobile */}
                <div className="pt-4 px-4 space-y-3">
                  <motion.div
                    custom={0}
                    variants={itemVariants}
                    initial="hidden"
                    animate="visible"
                  >
                    <Link
                      href="/contact"
                      onClick={closeMobileMenu}
                      className="w-full flex items-center justify-center px-6 py-3 border border-[#e5e7eb] text-[#111827] font-semibold hover:border-[#111827] hover:bg-[#f9fafb] transition-all text-sm gap-2 rounded-md"
                    >
                      <Phone className="w-4 h-4" />
                      Contact
                    </Link>
                  </motion.div>

                  <motion.div
                    custom={1}
                    variants={itemVariants}
                    initial="hidden"
                    animate="visible"
                  >
                    <Link
                      href="/#demarrer"
                      onClick={closeMobileMenu}
                      className="w-full flex items-center justify-center px-6 py-3 text-white font-bold text-sm gap-2 rounded-md shadow-[0_10px_20px_-5px_rgba(255,49,49,0.4)]"
                      style={{
                        background:
                          "linear-gradient(135deg, #ff3131 0%, #d42020 100%)",
                      }}
                    >
                      <Rocket className="w-4 h-4" />
                      Démarrer mon projet
                    </Link>
                  </motion.div>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </header>
  );
}