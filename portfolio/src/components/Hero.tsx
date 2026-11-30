"use client";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import SplitText from "./SplitText";

const roles = ["CS Student", "ML Engineer", "Full Stack Developer"];

export default function Hero() {
  const [roleIndex, setRoleIndex] = useState(0);
  const imgRef = useRef<HTMLImageElement>(null);
  const prefersReduced = useReducedMotion();

  useEffect(() => {
    if (prefersReduced) return;
    const interval = window.setInterval(() => {
      setRoleIndex((prev) => (prev + 1) % roles.length);
    }, 2800);
    return () => window.clearInterval(interval);
  }, [prefersReduced]);

  useEffect(() => {
    if (prefersReduced) return;
    let ticking = false;

    const updateParallax = () => {
      if (imgRef.current) {
        const y = Math.min(window.scrollY, 800) * -0.05;
        imgRef.current.style.setProperty("--py", `${y}px`);
      }
      ticking = false;
    };

    const onScroll = () => {
      if (!ticking) {
        ticking = true;
        window.requestAnimationFrame(updateParallax);
      }
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    updateParallax();
    return () => window.removeEventListener("scroll", onScroll);
  }, [prefersReduced]);

  return (
    <section
      id="home"
      className="hero-grid-bg relative isolate overflow-hidden pt-[140px] pb-[96px] lg:pt-[160px] lg:pb-[120px]"
    >
      <div className="max-w-[1120px] mx-auto px-6 sm:px-12 grid grid-cols-1 lg:grid-cols-[1.1fr_0.9fr] items-center gap-14">
        <div>
          <p className="mb-6 text-[var(--accent)] text-[1.0625rem] font-semibold">
            Hello, I&rsquo;m
          </p>

          <h1 className="font-display text-[clamp(3.5rem,1.5rem+8vw,8.5rem)] font-semibold leading-[0.92] tracking-[-0.035em] text-[var(--text)]">
            <SplitText>
              Ahmad{" "}
              <span className="block text-[var(--accent)]">Hassan</span>
            </SplitText>
          </h1>

          <p className="mt-7 text-[var(--text)] text-2xl font-medium tracking-[-0.02em] min-h-[2rem]">
            <AnimatePresence mode="wait">
              <motion.span
                key={roleIndex}
                initial={prefersReduced ? false : { opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={prefersReduced ? undefined : { opacity: 0, y: -8 }}
                transition={{ duration: 0.35, ease: [0.2, 0.7, 0.2, 1] }}
                className="inline-block"
              >
                {roles[roleIndex]}
              </motion.span>
            </AnimatePresence>
          </p>

          <p className="max-w-[30rem] mt-5 text-[var(--text-2)] text-xl leading-[1.45] tracking-[-0.016em]">
            Building Machine Learning and intelligent systems. Turning curiosity into impactful solutions.
          </p>

          <div className="flex flex-wrap gap-3.5 mt-9">
            <a
              href="#works"
              className="inline-flex items-center justify-center min-h-[48px] px-[26px] rounded-full bg-[var(--accent-fill)] text-[var(--on-accent)] text-[1.0625rem] font-medium hover:bg-[var(--accent-hover)] active:scale-[0.97] transition-all duration-200 hover:no-underline"
            >
              View my work
            </a>
            <a
              href="#contact"
              className="inline-flex items-center justify-center min-h-[48px] px-[26px] rounded-full border border-[var(--border-strong)] text-[var(--text)] text-[1.0625rem] font-medium hover:border-[var(--accent)] hover:text-[var(--accent)] active:scale-[0.97] transition-all duration-200 hover:no-underline"
            >
              Get in touch
            </a>
          </div>
        </div>

        <div
          className="hero-art-glow relative justify-self-center w-[min(100%,420px)] lg:w-[min(100%,500px)] aspect-[4/5.6] lg:-mt-9 overflow-hidden rounded-[32px] border border-[var(--border)] isolate"
          style={{
            background: "linear-gradient(160deg, var(--tint), var(--surface) 75%)",
          }}
        >
          <img
            ref={imgRef}
            src="/hero-image.png"
            alt="Portrait of Ahmad Hassan"
            width={500}
            height={500}
            className="absolute left-0 -bottom-12 w-full h-[calc(100%+48px)] object-cover object-bottom will-change-transform"
            style={{
              transform: prefersReduced ? "none" : "translate3d(0, var(--py, 0px), 0)",
            }}
          />
        </div>
      </div>
    </section>
  );
}
