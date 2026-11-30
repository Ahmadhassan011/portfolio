"use client";

import Reveal from "./Reveal";
import SplitText from "./SplitText";

const focusItems = [
  {
    title: "Real-world projects",
    description: "Deepening my understanding by building things that matter.",
  },
  {
    title: "Collaboration",
    description: "Working in environments where ideas are shared and tested together.",
  },
  {
    title: "Continuous learning",
    description: "Staying curious and growing with every project and challenge.",
  },
];

const tickets = [
  {
    heading: "Education",
    items: [
      {
        title: "BS Computer Science",
        place: "Namal University, Mianwali",
        period: "2023 – 2027",
      },
      {
        title: "FSc Pre-Engineering",
        place: "Daanish Higher Secondary School, Hasilpur",
        period: "2021 – 2023",
      },
    ],
  },
  {
    heading: "Experience",
    items: [
      {
        title: "Systems and Code Lead",
        place: "Open Source Society, Namal",
        period: "Aug 2025 – Present",
      },
      {
        title: "Developer",
        place: "AWS Cloud Club Namal",
        period: "Dec 2026 – Present",
      },
    ],
  },
];

export default function About() {
  return (
    <section id="about" className="py-24 sm:py-[140px]">
      <div className="max-w-[var(--wrap)] mx-auto px-6">
        <Reveal className="mb-16">
          <p className="mb-6 text-[var(--accent)] text-[1.0625rem] font-semibold">
            About me
          </p>
          <h2 className="font-display text-[clamp(2.25rem,1.4rem+3vw,4rem)] font-semibold leading-[1.02] tracking-[-0.025em] text-[var(--text)]">
            <SplitText>
              Specializing in{" "}
              <span className="text-[var(--accent)]">ML &amp; Intelligent Systems</span>
            </SplitText>
          </h2>
        </Reveal>

        <div className="grid grid-cols-1 lg:grid-cols-[1.25fr_0.75fr] gap-14 lg:gap-[72px] items-start">
          <Reveal>
            <p className="max-w-[26ch] text-[var(--text)] font-display text-[clamp(1.625rem,1.2rem+1vw,2.25rem)] font-semibold leading-[1.22] tracking-[-0.022em]">
              Computer Science student at Namal University with a growing interest in Machine Learning and intelligent systems.
            </p>

            <ul className="mt-14 p-0 list-none border-t border-[var(--border)]">
              {focusItems.map((item) => (
                <li
                  key={item.title}
                  className="grid grid-cols-1 lg:grid-cols-[200px_1fr] gap-1.5 lg:gap-6 items-baseline py-5 border-b border-[var(--border)]"
                >
                  <h3 className="text-[1.0625rem] font-semibold leading-[1.2] tracking-[-0.018em] text-[var(--text)]">
                    {item.title}
                  </h3>
                  <p className="text-[var(--text-2)] text-base leading-[1.5]">
                    {item.description}
                  </p>
                </li>
              ))}
            </ul>

            <p className="max-w-[44ch] mt-10 text-[var(--text-2)] text-[1.0625rem] leading-[1.6]">
              Committed to turning curiosity into impactful solutions by combining strong foundational knowledge with hands-on experience.
            </p>
          </Reveal>

          <div>
            {tickets.map((ticket, index) => (
              <Reveal key={ticket.heading} delay={index * 0.09}>
                <div className="p-8 mb-5 border border-dashed border-[var(--border-strong)] rounded-[var(--radius-sm)]">
                  <h3 className="mb-3.5 text-[1.0625rem] font-semibold leading-[1.2] tracking-[-0.018em] text-[var(--accent)]">
                    {ticket.heading}
                  </h3>
                  <ul className="m-0 p-0 list-none">
                    {ticket.items.map((item, itemIdx) => (
                      <li
                        key={item.title}
                        className={
                          itemIdx > 0
                            ? "mt-[18px] pt-[18px] border-t border-[var(--border)]"
                            : ""
                        }
                      >
                        <strong className="block font-medium text-[var(--text)]">
                          {item.title}
                        </strong>
                        <span className="block text-[var(--text-2)] text-[0.9375rem]">
                          {item.place}
                        </span>
                        <time className="block mt-1 text-[var(--text-2)] text-sm tabular-nums">
                          {item.period}
                        </time>
                      </li>
                    ))}
                  </ul>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
