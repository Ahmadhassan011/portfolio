"use client";

import { useState, useEffect, useRef } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { useLenis } from "./LenisProvider";
import ThemeToggle from "./ThemeToggle";

const navLinks = [
  { label: "About", href: "#about", id: "about" },
  { label: "Projects", href: "#works", id: "works" },
  { label: "Skills", href: "#skills", id: "skills" },
  { label: "Contact", href: "#contact", id: "contact" },
];

export default function Header() {
  const [activeId, setActiveId] = useState<string | null>(null);
  const [scrolled, setScrolled] = useState(false);
  const clickLockUntilRef = useRef(0);
  const prefersReduced = useReducedMotion();
  const lenis = useLenis();

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 24);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const home = document.getElementById("home");
    const sections = navLinks
      .map((link) => document.getElementById(link.id))
      .filter((el): el is HTMLElement => Boolean(el));

    const targets = home ? [home, ...sections] : sections;
    if (!targets.length || !("IntersectionObserver" in window)) return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (Date.now() < clickLockUntilRef.current) return;
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveId(entry.target.id === "home" ? null : entry.target.id);
          }
        });
      },
      { rootMargin: "-45% 0px -50% 0px" }
    );

    targets.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  const handleNavClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    id: string | null,
    href: string
  ) => {
    clickLockUntilRef.current = Date.now() + 1150;
    setActiveId(id);

    const target = document.querySelector(href);
    if (target) {
      e.preventDefault();
      if (lenis) {
        lenis.scrollTo(target as HTMLElement, { offset: -80, duration: 1.1 });
      } else {
        target.scrollIntoView({
          behavior: prefersReduced ? "auto" : "smooth",
          block: "start",
        });
      }
    }
  };

  return (
    <>
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-3 focus:z-[100] focus:px-4 focus:py-2.5 focus:rounded-[10px] focus:bg-[var(--surface)] focus:text-[var(--text)]"
      >
        Skip to content
      </a>

      <header
        className={`fixed left-0 right-0 z-50 flex justify-center pointer-events-none transition-[top,padding] duration-500 ease-[cubic-bezier(0.2,0.7,0.2,1)] ${
          scrolled ? "top-3 sm:top-4 px-4" : "top-0 px-0"
        }`}
      >
        <motion.div
          layout
          transition={
            prefersReduced
              ? { duration: 0 }
              : { layout: { duration: 0.45, ease: [0.2, 0.7, 0.2, 1] } }
          }
          className={`flex items-center max-w-full pointer-events-auto border ${
            scrolled
              ? "w-full sm:w-auto gap-3 p-1 sm:p-1.5 pl-3.5 sm:pl-5 rounded-full shadow-[0_10px_30px_rgba(0,0,0,0.18)]"
              : "w-full justify-between gap-4 px-5 sm:px-10 py-2.5 rounded-none border-t-0 border-x-0"
          }`}
          style={{
            borderColor: "color-mix(in srgb, var(--border) 70%, transparent)",
            background: "color-mix(in srgb, var(--surface) 62%, transparent)",
            WebkitBackdropFilter: "saturate(180%) blur(22px)",
            backdropFilter: "saturate(180%) blur(22px)",
          }}
        >
          <a
            href="#home"
            onClick={(e) => handleNavClick(e, null, "#home")}
            className={`${
              scrolled ? "hidden sm:inline-block" : "inline-block"
            } text-[var(--text)] text-base font-semibold whitespace-nowrap hover:no-underline`}
          >
            Ahmad Hassan
          </a>

          <nav
            aria-label="Primary"
            className={`relative isolate flex items-center gap-0.5 overflow-x-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden ${
              scrolled ? "flex-1 sm:flex-initial" : ""
            }`}
          >
            {navLinks.map((link) => {
              const isActive = activeId === link.id;
              return (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={(e) => handleNavClick(e, link.id, link.href)}
                  aria-current={isActive ? "true" : undefined}
                  className={`relative inline-flex items-center min-h-[40px] px-2.5 sm:px-3.5 rounded-full text-sm sm:text-[0.9375rem] whitespace-nowrap transition-colors duration-200 hover:no-underline ${
                    isActive
                      ? "text-[var(--on-accent)]"
                      : "text-[var(--text-2)] hover:text-[var(--text)]"
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="active-nav-pill"
                      transition={
                        prefersReduced
                          ? { duration: 0 }
                          : { type: "spring", stiffness: 380, damping: 34, mass: 0.8 }
                      }
                      className="absolute inset-0 rounded-full bg-[var(--accent-fill)] -z-10"
                      aria-hidden="true"
                    />
                  )}
                  <span className="relative z-10">{link.label}</span>
                </a>
              );
            })}
          </nav>

          <ThemeToggle />
        </motion.div>
      </header>
    </>
  );
}
