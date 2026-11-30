"use client";

import Reveal from "./Reveal";
import SplitText from "./SplitText";

const socials = [
  {
    icon: "fab fa-linkedin-in",
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/ahmad-h01",
  },
  {
    icon: "fab fa-github",
    label: "GitHub",
    href: "https://github.com/Ahmadhassan011",
  },
];

export default function Contact() {
  return (
    <section id="contact" className="py-24 sm:py-[140px] bg-[var(--bg-alt)]">
      <div className="max-w-[var(--wrap)] mx-auto px-6">
        <Reveal>
          <div className="flex flex-col items-center py-[clamp(48px,8vw,104px)] px-6 border border-[var(--border)] rounded-[var(--radius)] bg-[var(--surface)] text-center">
            <p className="mb-[18px] text-[var(--accent)] text-[1.0625rem] font-semibold">
              Contact
            </p>
            <h2 className="font-display text-[clamp(2.25rem,1.6rem+3vw,4rem)] font-semibold leading-[1.02] tracking-[-0.035em] text-[var(--text)]">
              <SplitText>
                Have an idea?
                <br />
                Let&rsquo;s build it.
              </SplitText>
            </h2>

            <a
              href="mailto:ahmadhassan6531@gmail.com"
              className="group inline-flex items-center gap-3 mt-8 pb-1.5 border-b-2 text-[var(--text)] text-[clamp(1.125rem,0.9rem+0.9vw,1.5rem)] font-medium tracking-[-0.02em] transition-colors duration-200 hover:border-[var(--accent)] hover:text-[var(--accent)] hover:no-underline"
              style={{
                borderBottomColor: "color-mix(in srgb, var(--accent) 35%, transparent)",
              }}
            >
              ahmadhassan6531@gmail.com
              <i
                className="fa-solid fa-arrow-right text-[var(--accent)] text-[0.85em] transition-transform duration-200 group-hover:translate-x-1"
                aria-hidden="true"
              />
            </a>

            <div className="flex flex-wrap justify-center gap-2.5 mt-9">
              {socials.map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={s.label}
                  className="inline-flex items-center justify-center w-12 h-12 rounded-full border border-[var(--border-strong)] text-[var(--text)] text-lg transition-colors duration-200 hover:border-[var(--accent)] hover:text-[var(--accent)] hover:no-underline"
                >
                  <i className={s.icon} aria-hidden="true" />
                </a>
              ))}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
