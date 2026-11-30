"use client";

import { useEffect, useRef } from "react";

interface SplitTextProps {
  children: React.ReactNode;
  className?: string;
}

/**
 * Reveals heading text word-by-word on scroll, with a
 * `[data-split]` stagger while respecting `prefers-reduced-motion`.
 */
export default function SplitText({ children, className = "" }: SplitTextProps) {
  const ref = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced || !("IntersectionObserver" in window)) {
      el.classList.add("is-visible");
      return;
    }

    let word = 0;
    const walk = (node: Node) => {
      [...node.childNodes].forEach((child) => {
        if (child.nodeType === Node.TEXT_NODE && child.textContent) {
          const fragment = document.createDocumentFragment();
          child.textContent.split(/(\s+)/).forEach((part) => {
            if (!part) return;
            if (/^\s+$/.test(part)) {
              fragment.append(part);
              return;
            }
            const outer = document.createElement("span");
            const inner = document.createElement("span");
            outer.className = "split-word";
            inner.textContent = part;
            inner.style.setProperty("--w", String(word++));
            outer.append(inner);
            fragment.append(outer);
          });
          child.parentNode?.replaceChild(fragment, child);
        } else if (child.nodeType === Node.ELEMENT_NODE) {
          walk(child);
        }
      });
    };

    walk(el);

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { rootMargin: "0px 0px -10% 0px", threshold: 0.12 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <span ref={ref} data-split="" className={className}>
      {children}
    </span>
  );
}
