"use client";

import { useEffect, useRef, useState } from "react";
import Reveal from "./Reveal";
import SplitText from "./SplitText";
import ProjectModal from "./ProjectModal";

interface ProjectData {
  title: string;
  description: string;
  summary: string;
  highlights: string[];
  tags: string[];
  liveUrl: string;
  githubUrl: string;
  year: string;
}

const projects: ProjectData[] = [
  {
    title: "BioQuest",
    description: "AI-Driven Drug Discovery Platform",
    summary:
      "Multi-agent discovery loop with a GNN for binding affinity prediction, a toxicity classifier, and a VAE for novel molecule generation.",
    highlights: [
      "Multi-agent architecture with Generator, Evaluator, and Refiner agents working in an iterative discovery loop",
      "GNN-DTI model for binding affinity prediction, toxicity classifier, and VAE for novel molecule generation",
      "Hybrid generation combining RDKit evolutionary algorithms with VAE-based molecular generation",
      "Pareto multi-objective optimization balancing affinity, toxicity, QED, and synthetic accessibility",
      "Three interfaces: CLI, Streamlit web UI, and Python API for flexible interaction",
    ],
    tags: ["Python", "PyTorch", "GNN", "VAE", "RDKit"],
    liveUrl: "#",
    githubUrl: "https://github.com/Ahmadhassan011/BioQuest",
    year: "2025",
  },
  {
    title: "Bayes Emotion Classifier",
    description: "Emotion Prediction from Behavioral Data",
    summary:
      "A Naive Bayes classifier built from first principles, reaching 85.4% accuracy on unseen test data.",
    highlights: [
      "Custom Naive Bayes classifier built from first principles using core probability theory — computing prior probabilities and conditional likelihoods manually",
      "Dataset of 1000+ behavioral samples with features: age, gender, platform type, daily screen time, content generation frequency, likes, comments, and messages per day",
      "Extensive preprocessing: invalid record removal, numeric standardization, forward-filling missing values, label encoding of categorical features, and stratified train-test split",
      "Evaluated using accuracy, precision, recall, F1-score, and confusion matrix — achieved 85.4% accuracy on unseen test data",
      "Model serialized with joblib alongside label encoders for consistent predictions on new user profiles",
      "Built in collaboration with Shehr Bano as part of a Probability and Statistics course",
    ],
    tags: ["Python", "Pandas", "NumPy", "Scikit-learn"],
    liveUrl: "#",
    githubUrl: "https://github.com/Ahmadhassan011/bayes-emotion-classifier",
    year: "2025",
  },
  {
    title: "RISC-V Processor",
    description: "Interactive Pipeline Visualizer",
    summary:
      "A 5-stage pipelined RV32I processor with a web simulator that steps through execution and shows pipeline stages in real time.",
    highlights: [
      "5-stage pipelined RISC-V processor supporting the complete RV32I base instruction set with IF, ID, EX, MEM, and WB stages",
      "Web-based simulation environment to load or write RISC-V assembly, step through execution, and observe pipeline stage transitions in real time",
      "Real-time display of registers, memory state, and control signals with data forwarding and hazard detection logic",
      "Two execution backends: hardware-level Verilog simulation using Icarus Verilog and a faster Python software model",
      "Flask-powered backend with HTML, CSS, and JavaScript frontend — includes example programs for arithmetic, branching, and memory operations",
      "Built in collaboration with Anam Fatima, Muhammad Gulfam Afzal, and Reeha Batool",
    ],
    tags: ["Verilog", "JavaScript", "Flask", "Computer Architecture"],
    liveUrl: "#",
    githubUrl: "https://github.com/Ahmadhassan011/RISC-V-processor",
    year: "2025",
  },
  {
    title: "Smart City IoT",
    description: "IoT-Driven Network with QoS",
    summary:
      "A Cisco Packet Tracer smart city network with VLAN segmentation, QoS for emergency traffic, and SNMP monitoring.",
    highlights: [
      "IoT-driven smart city network designed in Cisco Packet Tracer with integrated monitoring and Quality of Service (QoS) protocols",
      "VLAN segmentation for Traffic Management, Healthcare, Fire Services, and Administrative Control to minimize broadcast congestion and enforce departmental isolation",
      "QoS policies that prioritize emergency data packets, ensuring responsive services under heavy load",
      "Router-on-a-Stick for Inter-VLAN communication, DHCP for automated address management, and ACL enforcement for administrative integrity",
      "Centralized HTTP-based dashboard and SNMP configurations for real-time visibility and automated alerts",
      "Built in collaboration with Rayan Badar under the guidance of Sir Shahzad Arif",
    ],
    tags: ["SNMP", "VLAN", "QoS", "Networking"],
    liveUrl: "#",
    githubUrl: "#",
    year: "2025",
  },
  {
    title: "Phonebook System",
    description: "AVL Tree-Based Data Management",
    summary:
      "An O(log n) phonebook with prefix search, call history tracking, and CSV persistence.",
    highlights: [
      "AVL-tree-based phonebook with O(log n) insertion, deletion, and search operations",
      "Supports prefix search, call history tracking (most/recent/longest calls), and CSV persistence",
      "Modular C++ design with separate header and source files for maintainability",
    ],
    tags: ["C++", "AVL Trees", "OOP"],
    liveUrl: "#",
    githubUrl: "https://github.com/Ahmadhassan011/balanced-phone-book",
    year: "2024",
  },
  {
    title: "AntFarm Simulation",
    description: "Software Design Patterns",
    summary:
      "A multi-agent ant colony simulation built on Observer, Strategy, Factory, and State patterns.",
    highlights: [
      "Multi-agent ant colony simulation demonstrating Observer, Strategy, Factory, and State design patterns",
      "Models ant colony behavior including resource gathering, environmental interaction, and task allocation",
    ],
    tags: ["C++", "Design Patterns", "Simulation"],
    liveUrl: "#",
    githubUrl: "https://github.com/Ahmadhassan011/AntFarm-Simulation-using-Design-Patterns",
    year: "2024",
  },
];

function ProjectFigure({ title }: { title: string }) {
  switch (title) {
    case "BioQuest":
      return (
        <svg viewBox="0 0 320 180" fill="none" className="w-full h-full">
          <circle cx="96" cy="90" r="22" stroke="currentColor" strokeWidth="2" />
          <circle cx="160" cy="54" r="18" stroke="currentColor" strokeWidth="2" />
          <circle cx="160" cy="126" r="18" stroke="currentColor" strokeWidth="2" />
          <circle cx="224" cy="90" r="22" stroke="var(--accent)" strokeWidth="2.5" />
          <path d="M115 79L144 63M115 101L144 117M176 63L204 79M176 117L204 101" stroke="currentColor" strokeWidth="1.8" opacity=".65" />
          <circle cx="224" cy="90" r="7" fill="var(--accent)" />
        </svg>
      );
    case "Bayes Emotion Classifier":
      return (
        <svg viewBox="0 0 320 180" fill="none" className="w-full h-full">
          <path d="M40 138C88 138 112 42 160 42C208 42 232 138 280 138" stroke="var(--accent)" strokeWidth="2.5" />
          <path d="M40 138H280M160 32V146" stroke="currentColor" strokeWidth="1.4" strokeDasharray="4 4" opacity=".6" />
          <circle cx="160" cy="42" r="6" fill="var(--accent)" />
          <circle cx="116" cy="96" r="4.5" fill="currentColor" opacity=".65" />
          <circle cx="204" cy="96" r="4.5" fill="currentColor" opacity=".65" />
        </svg>
      );
    case "RISC-V Processor":
      return (
        <svg viewBox="0 0 320 180" fill="none" className="w-full h-full">
          <rect x="34" y="64" width="44" height="52" rx="8" stroke="currentColor" strokeWidth="1.8" />
          <rect x="90" y="64" width="44" height="52" rx="8" stroke="currentColor" strokeWidth="1.8" />
          <rect x="146" y="64" width="44" height="52" rx="8" stroke="var(--accent)" strokeWidth="2.2" fill="var(--tint)" />
          <rect x="202" y="64" width="44" height="52" rx="8" stroke="currentColor" strokeWidth="1.8" />
          <rect x="258" y="64" width="32" height="52" rx="8" stroke="currentColor" strokeWidth="1.8" />
          <text x="56" y="95" textAnchor="middle" fill="currentColor" fontSize="11" fontWeight="600">IF</text>
          <text x="112" y="95" textAnchor="middle" fill="currentColor" fontSize="11" fontWeight="600">ID</text>
          <text x="168" y="95" textAnchor="middle" fill="var(--accent)" fontSize="11" fontWeight="700">EX</text>
          <text x="224" y="95" textAnchor="middle" fill="currentColor" fontSize="11" fontWeight="600">MEM</text>
          <text x="274" y="95" textAnchor="middle" fill="currentColor" fontSize="11" fontWeight="600">WB</text>
        </svg>
      );
    case "Smart City IoT":
      return (
        <svg viewBox="0 0 320 180" fill="none" className="w-full h-full">
          <rect x="142" y="72" width="36" height="36" rx="8" stroke="var(--accent)" strokeWidth="2.2" fill="var(--tint)" />
          <circle cx="88" cy="48" r="12" stroke="currentColor" strokeWidth="1.8" />
          <circle cx="232" cy="48" r="12" stroke="currentColor" strokeWidth="1.8" />
          <circle cx="88" cy="132" r="12" stroke="currentColor" strokeWidth="1.8" />
          <circle cx="232" cy="132" r="12" stroke="currentColor" strokeWidth="1.8" />
          <path d="M98 55L142 78M222 55L178 78M98 125L142 102M222 125L178 102" stroke="currentColor" strokeWidth="1.6" opacity=".6" />
        </svg>
      );
    case "Phonebook System":
      return (
        <svg viewBox="0 0 320 180" fill="none" className="w-full h-full">
          <circle cx="160" cy="48" r="14" stroke="var(--accent)" strokeWidth="2.2" fill="var(--tint)" />
          <circle cx="104" cy="94" r="13" stroke="currentColor" strokeWidth="1.8" />
          <circle cx="216" cy="94" r="13" stroke="currentColor" strokeWidth="1.8" />
          <circle cx="76" cy="138" r="11" stroke="currentColor" strokeWidth="1.6" opacity=".7" />
          <circle cx="132" cy="138" r="11" stroke="currentColor" strokeWidth="1.6" opacity=".7" />
          <circle cx="188" cy="138" r="11" stroke="currentColor" strokeWidth="1.6" opacity=".7" />
          <path d="M149 58L114 84M171 58L206 84M96 105L82 128M112 105L126 128M208 105L194 128" stroke="currentColor" strokeWidth="1.6" opacity=".6" />
        </svg>
      );
    default:
      return (
        <svg viewBox="0 0 320 180" fill="none" className="w-full h-full">
          <path d="M56 124C102 124 114 56 160 56C206 56 218 124 264 124" stroke="var(--accent)" strokeWidth="2.2" strokeDasharray="5 5" />
          <circle cx="80" cy="116" r="8" fill="var(--accent)" />
          <circle cx="160" cy="56" r="14" stroke="currentColor" strokeWidth="2" fill="var(--tint)" />
          <circle cx="240" cy="116" r="8" stroke="currentColor" strokeWidth="2" />
        </svg>
      );
  }
}

export default function Works() {
  const [selected, setSelected] = useState<ProjectData | null>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const offsetRef = useRef(0);
  const pausedRef = useRef(false);
  const dragRef = useRef({
    active: false,
    moved: false,
    startX: 0,
    startOffset: 0,
  });

  useEffect(() => {
    pausedRef.current = Boolean(selected);
  }, [selected]);

  const getMaxOffset = () => {
    const container = containerRef.current;
    const track = trackRef.current;
    if (!container || !track) return 0;
    return Math.max(0, track.scrollWidth - container.clientWidth);
  };

  const setClampedOffset = (next: number) => {
    const track = trackRef.current;
    if (!track) return;
    const maxOffset = getMaxOffset();
    offsetRef.current = Math.min(Math.max(next, 0), maxOffset);
    track.style.transform = `translate3d(${-offsetRef.current}px, 0, 0)`;
  };

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) return;

    let rafId = 0;
    let lastTime = performance.now();
    const speedPxPerSec = 20;

    const tick = (now: number) => {
      const dt = Math.min((now - lastTime) / 1000, 0.05);
      lastTime = now;

      const maxOffset = getMaxOffset();
      if (maxOffset > 0 && !pausedRef.current && !dragRef.current.active) {
        let next = offsetRef.current + speedPxPerSec * dt;
        if (next >= maxOffset) {
          next = 0;
        }
        offsetRef.current = next;
        track.style.transform = `translate3d(${-next}px, 0, 0)`;
      }

      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, []);

  return (
    <section id="works" className="py-24 sm:py-[140px] bg-[var(--bg-alt)]">
      <div className="max-w-[var(--wrap)] mx-auto px-6">
        <Reveal className="flex flex-wrap items-end justify-between gap-6 mb-14">
          <h2 className="font-display text-[clamp(2.25rem,1.4rem+3vw,4rem)] font-semibold leading-[1.02] tracking-[-0.025em] text-[var(--text)]">
            <SplitText>Projects</SplitText>
          </h2>
        </Reveal>
      </div>

      <div
        ref={containerRef}
        onMouseEnter={() => {
          pausedRef.current = true;
        }}
        onMouseLeave={() => {
          if (!selected) pausedRef.current = false;
          dragRef.current.active = false;
        }}
        onPointerDown={(e) => {
          if (e.button !== 0) return;
          dragRef.current = {
            active: true,
            moved: false,
            startX: e.clientX,
            startOffset: offsetRef.current,
          };
        }}
        onPointerMove={(e) => {
          if (!dragRef.current.active) return;
          const dx = e.clientX - dragRef.current.startX;
          if (Math.abs(dx) > 5) {
            dragRef.current.moved = true;
          }
          setClampedOffset(dragRef.current.startOffset - dx);
        }}
        onPointerUp={() => {
          dragRef.current.active = false;
        }}
        onPointerCancel={() => {
          dragRef.current.active = false;
        }}
        onWheel={(e) => {
          const isHorizontal = Math.abs(e.deltaX) > Math.abs(e.deltaY) || e.shiftKey;
          if (!isHorizontal) return;
          e.preventDefault();
          const delta = Math.abs(e.deltaX) > Math.abs(e.deltaY) ? e.deltaX : e.deltaY;
          setClampedOffset(offsetRef.current + delta);
        }}
        className="overflow-hidden touch-pan-y pt-2 pb-9 select-none cursor-grab active:cursor-grabbing"
      >
        <div
          ref={trackRef}
          className="flex gap-5 w-max will-change-transform"
          style={{
            paddingLeft: "max(24px, calc(50vw - 600px))",
            paddingRight: "max(24px, calc(50vw - 600px))",
          }}
        >
          {projects.map((project) => (
            <article
              key={project.title}
              role="button"
              tabIndex={0}
              onClick={() => {
                if (dragRef.current.moved) {
                  dragRef.current.moved = false;
                  return;
                }
                setSelected(project);
              }}
              onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === " ") {
                  e.preventDefault();
                  setSelected(project);
                }
              }}
              onPointerMove={(e) => {
                const rect = e.currentTarget.getBoundingClientRect();
                e.currentTarget.style.setProperty("--mx", `${e.clientX - rect.left}px`);
                e.currentTarget.style.setProperty("--my", `${e.clientY - rect.top}px`);
              }}
              className="slide-glow relative flex flex-col shrink-0 w-[min(420px,84vw)] min-h-[330px] sm:min-h-[360px] overflow-hidden border border-[var(--border)] rounded-[var(--radius)] cursor-pointer transition-all duration-300 hover:-translate-y-1 hover:border-[var(--border-strong)] focus-visible:outline-2 focus-visible:outline-[var(--accent)]"
              style={{
                background: "linear-gradient(170deg, var(--surface), var(--bg-alt))",
              }}
            >
              <figure
                aria-hidden="true"
                className="relative z-[1] h-28 sm:h-32 w-full flex items-center justify-center text-[var(--text-2)] pointer-events-none"
                style={{
                  background: "radial-gradient(circle at 50% 45%, var(--tint), transparent 78%)",
                  maskImage: "linear-gradient(to bottom, black 62%, transparent 100%)",
                  WebkitMaskImage: "linear-gradient(to bottom, black 62%, transparent 100%)",
                }}
              >
                <ProjectFigure title={project.title} />
              </figure>

              <div className="relative z-[1] flex flex-1 flex-col gap-2 px-6 pb-5 pt-1 sm:px-8 sm:pb-6">
                <div className="flex items-center justify-between">
                  <span className="px-3 py-[5px] rounded-full bg-[var(--tint)] text-[var(--accent)] text-[0.8125rem] font-semibold">
                    {project.year}
                  </span>
                  {project.githubUrl !== "#" && (
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={(e) => e.stopPropagation()}
                      aria-label={`${project.title} source code on GitHub`}
                      className="inline-flex items-center justify-center w-10 h-10 rounded-full border border-[var(--border-strong)] text-[var(--text)] text-base hover:border-[var(--accent)] hover:text-[var(--accent)] hover:no-underline transition-colors"
                    >
                      <i className="fab fa-github" aria-hidden="true" />
                    </a>
                  )}
                </div>

                <h3 className="mt-auto font-display text-[clamp(1.5rem,1.2rem+0.9vw,2rem)] font-semibold leading-[1.08] tracking-[-0.03em] text-[var(--text)]">
                  {project.title}
                </h3>
                <p className="text-[var(--accent)] text-sm sm:text-[0.9375rem] font-medium">
                  {project.description}
                </p>
                <p className="text-[var(--text-2)] text-sm sm:text-[0.9375rem]">
                  {project.summary}
                </p>

                <ul className="flex flex-wrap gap-2 mt-2 p-0 list-none">
                  {project.tags.map((tag) => (
                    <li
                      key={tag}
                      className="px-3 py-[5px] border border-[var(--border)] rounded-full text-[var(--text-2)] text-[0.8125rem] font-medium"
                    >
                      {tag}
                    </li>
                  ))}
                </ul>
              </div>
            </article>
          ))}
        </div>
      </div>

      <ProjectModal project={selected} onClose={() => setSelected(null)} />
    </section>
  );
}
