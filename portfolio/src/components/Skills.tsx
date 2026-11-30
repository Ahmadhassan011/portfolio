"use client";

import Reveal from "./Reveal";
import SplitText from "./SplitText";

interface SkillItem {
  icon: string;
  name: string;
}

interface SkillGroup {
  category: string;
  items: SkillItem[];
}

const skillGroups: SkillGroup[] = [
  {
    category: "Languages",
    items: [
      { icon: "devicon-c-plain", name: "C" },
      { icon: "devicon-cplusplus-plain", name: "C++" },
      { icon: "devicon-python-plain", name: "Python" },
      { icon: "devicon-typescript-original", name: "TypeScript" },
      { icon: "devicon-javascript-plain", name: "JavaScript" },
    ],
  },
  {
    category: "Machine Learning",
    items: [
      { icon: "devicon-pytorch-original", name: "PyTorch" },
      { icon: "devicon-scikitlearn-plain", name: "Scikit-learn" },
      { icon: "devicon-numpy-plain", name: "NumPy" },
      { icon: "devicon-pandas-plain", name: "Pandas" },
      { icon: "devicon-matplotlib-plain", name: "Matplotlib" },
    ],
  },
  {
    category: "Web Development",
    items: [
      { icon: "devicon-nextjs-plain", name: "Next.js" },
      { icon: "devicon-express-original", name: "Express.js" },
      { icon: "devicon-fastapi-plain", name: "FastAPI" },
      { icon: "devicon-flask-original", name: "Flask" },
      { icon: "devicon-django-plain", name: "Django" },
      { icon: "devicon-html5-plain", name: "HTML5" },
      { icon: "devicon-css3-plain", name: "CSS3" },
    ],
  },
  {
    category: "Databases",
    items: [
      { icon: "devicon-mysql-original", name: "MySQL" },
      { icon: "devicon-postgresql-plain", name: "PostgreSQL" },
      { icon: "devicon-mongodb-plain", name: "MongoDB" },
      { icon: "devicon-oracle-original", name: "Oracle" },
    ],
  },
  {
    category: "Cloud & DevOps",
    items: [
      { icon: "devicon-azure-plain", name: "Azure" },
      { icon: "devicon-git-plain", name: "Git" },
      { icon: "devicon-docker-plain", name: "Docker" },
      { icon: "devicon-jenkins-plain", name: "Jenkins" },
      { icon: "devicon-githubactions-plain", name: "GitHub Actions" },
    ],
  },
  {
    category: "Tools",
    items: [
      { icon: "devicon-vscode-plain", name: "VS Code" },
      { icon: "devicon-androidstudio-plain", name: "Android Studio" },
      { icon: "devicon-jupyter-plain", name: "Jupyter" },
      { icon: "devicon-figma-plain", name: "Figma" },
      { icon: "devicon-selenium-original", name: "Selenium" },
      { icon: "devicon-linux-plain", name: "Linux" },
      { icon: "devicon-bash-plain", name: "Bash" },
    ],
  },
];

export default function Skills() {
  return (
    <section id="skills" className="py-24 sm:py-[140px]">
      <div className="max-w-[var(--wrap)] mx-auto px-6">
        <Reveal className="flex flex-wrap items-end justify-between gap-6 mb-14">
          <h2 className="font-display text-[clamp(2.25rem,1.4rem+3vw,4rem)] font-semibold leading-[1.02] tracking-[-0.025em] text-[var(--text)]">
            <SplitText>Skills</SplitText>
          </h2>
        </Reveal>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {skillGroups.map((group, index) => (
            <Reveal key={group.category} delay={index * 0.06} className="flex">
              <article className="flex flex-col gap-4 w-full p-[26px] border border-[var(--border)] rounded-[24px] bg-[var(--surface)] transition-all duration-300 hover:-translate-y-[3px] hover:shadow-[var(--shadow)]">
                <h3 className="text-[var(--accent)] text-[1.1875rem] font-semibold leading-[1.2] tracking-[-0.016em]">
                  {group.category}
                </h3>
                <ul className="grid grid-cols-3 gap-2.5 m-0 p-0 list-none">
                  {group.items.map((item) => (
                    <li
                      key={item.name}
                      className="flex flex-col items-center justify-center gap-2 pt-3.5 px-1.5 pb-3 rounded-[16px] bg-[var(--bg)] text-center transition-all duration-200 hover:bg-[var(--tint)] hover:-translate-y-0.5"
                    >
                      <i
                        className={`${item.icon} text-[2rem] leading-none text-[var(--text)]`}
                        aria-hidden="true"
                      />
                      <span className="text-[var(--text-2)] text-[0.8125rem] font-medium leading-[1.25]">
                        {item.name}
                      </span>
                    </li>
                  ))}
                </ul>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
