export type Lang = "fr" | "en";

export type ExperienceItem = {
  title: string;
  company: string;
  period: string;
  description: string;
};

export type SkillGroup = {
  label: string;
  items: string[];
};

export type Translations = {
  nav: {
    about: string;
    experience: string;
    portfolio: string;
    skills: string;
    contact: string;
  };
  hero: {
    eyebrow: string;
    headline: string;
    role: string;
    description: string;
    whatsapp: string;
    resume: string;
  };
  about: {
    title: string;
    paragraphs: string[];
  };
  experience: {
    title: string;
    present: string;
    items: ExperienceItem[];
  };
  portfolio: {
    title: string;
    confidential: string;
    items: { title: string; description: string; href: string }[];
  };
  skills: {
    title: string;
    groups: SkillGroup[];
    softTitle: string;
    softSkills: { title: string; description: string }[];
  };
  contact: {
    title: string;
    description: string;
    email: string;
    linkedin: string;
    github: string;
  };
  footer: string;
  xmas: {
    message: string;
    dismiss: string;
  };
};

export const translations: Record<Lang, Translations> = {
  fr: {
    nav: {
      about: "À propos",
      experience: "Expérience",
      portfolio: "Portfolio",
      skills: "Compétences",
      contact: "Contact",
    },
    hero: {
      eyebrow: "Herman Geku",
      headline:
        "J'aide les entreprises à lancer des produits web fiables et rentables.",
      role: "Développeur Full-Stack — React, Next.js, Node.js",
      description:
        "Je conçois des applications rapides, intuitives et maintenables qui transforment des idées en résultats mesurables : plus d'utilisateurs actifs, une meilleure conversion et des workflows simplifiés pour les équipes.",
      whatsapp: "Discutons de votre projet",
      resume: "Voir mon CV",
    },
    about: {
      title: "À propos",
      paragraphs: [
        "Développeur full-stack avec 5+ ans d'expérience, je construis des interfaces claires et des backends robustes pour des startups, PME et équipes produit qui veulent livrer vite sans sacrifier la qualité.",
        "Mon approche est orientée impact : cadrage des besoins, choix techniques pertinents, implémentation propre et suivi des performances. Je priorise toujours la lisibilité du code, les tests utiles et l'évolutivité du produit.",
        "Si vous cherchez un profil capable de dialoguer avec le business, le design et la technique pour faire avancer un produit concrètement, nous pouvons collaborer efficacement.",
      ],
    },
    experience: {
      title: "Expérience",
      present: "Présent",
      items: [
        {
          title: "Lead Developer Full-Stack",
          company: "TechCorp Solutions",
          period: "Jan 2023 — Présent",
          description:
            "Pilotage de projets web de bout en bout, de la conception au déploiement, avec un focus sur la performance et la valeur métier.",
        },
        {
          title: "Développeur Full-Stack Senior",
          company: "Innovation Labs",
          period: "Mar 2020 — Dec 2022",
          description:
            "Conception de fonctionnalités critiques, optimisation de l'expérience utilisateur et accompagnement d'équipes pluridisciplinaires.",
        },
        {
          title: "Développeur Full-Stack",
          company: "StartupHub Inc.",
          period: "Jun 2019 — Feb 2020",
          description:
            "Mise en place de produits MVP et itérations rapides basées sur les retours utilisateurs pour accélérer la traction.",
        },
      ],
    },
    portfolio: {
      title: "Portfolio",
      confidential: "Projet confidentiel",
      items: [],
    },
    skills: {
      title: "Compétences",
      groups: [
        {
          label: "Frontend",
          items: [
            "React.js & Next.js",
            "TypeScript & JavaScript",
            "Tailwind CSS",
            "HTML5 & Responsive Design",
          ],
        },
        {
          label: "Backend",
          items: [
            "Node.js & Express.js",
            "RESTful APIs & GraphQL",
            "PostgreSQL & MongoDB",
            "Authentication & Authorization",
          ],
        },
        {
          label: "DevOps & Outils",
          items: [
            "Git & GitHub",
            "Docker & CI/CD",
            "Vercel & AWS",
            "Jest & Testing Library",
          ],
        },
      ],
      softTitle: "Soft Skills",
      softSkills: [
        {
          title: "Communication",
          description:
            "Capacité à expliquer des concepts techniques complexes de manière claire et accessible à tous les niveaux.",
        },
        {
          title: "Travail d'équipe",
          description:
            "Collaboration efficace avec les équipes multidisciplinaires et contribution active aux projets collectifs.",
        },
        {
          title: "Résolution de problèmes",
          description:
            "Approche analytique et créative pour identifier et résoudre les défis techniques complexes.",
        },
        {
          title: "Adaptabilité",
          description:
            "Apprentissage rapide de nouvelles technologies et adaptation aux environnements en constante évolution.",
        },
        {
          title: "Gestion du temps",
          description:
            "Organisation efficace des priorités et respect des délais dans un environnement agile.",
        },
        {
          title: "Leadership",
          description:
            "Mentorat des développeurs juniors et prise d'initiatives pour améliorer les processus d'équipe.",
        },
      ],
    },
    contact: {
      title: "Contact",
      description:
        "Vous recrutez un développeur full-stack ou vous lancez un produit digital ? Écrivez-moi avec votre objectif, vos délais et votre contexte : je vous propose une approche concrète et un plan d'action clair sous 24h.",
      email: "kg.geku@gmail.com",
      linkedin: "linkedin.com/in/hermangeku",
      github: "github.com/hermangeku",
    },
    footer: "© 2026 Herman Geku. Tous droits réservés.",
    xmas: {
      message: "Joyeuses fêtes de fin d'année !",
      dismiss: "Masquer la bannière de fêtes",
    },
  },
  en: {
    nav: {
      about: "About",
      experience: "Experience",
      portfolio: "Portfolio",
      skills: "Skills",
      contact: "Contact",
    },
    hero: {
      eyebrow: "Herman Geku",
      headline: "I help companies launch reliable and profitable web products.",
      role: "Full-Stack Developer — React, Next.js, Node.js",
      description:
        "I build fast, intuitive, and maintainable applications that turn ideas into measurable outcomes: higher user engagement, better conversion, and streamlined team workflows.",
      whatsapp: "Let's discuss your project",
      resume: "Download Resume",
    },
    about: {
      title: "About",
      paragraphs: [
        "Full-stack developer with 5+ years of experience, I build clear user interfaces and robust backends for startups, SMEs, and product teams that need to ship fast without sacrificing quality.",
        "My approach is impact-driven: requirement framing, pragmatic technical decisions, clean implementation, and performance monitoring. I consistently prioritize code readability, useful tests, and long-term scalability.",
        "If you need someone who can align business, design, and engineering to move a product forward, we will work very effectively together.",
      ],
    },
    experience: {
      title: "Experience",
      present: "Present",
      items: [
        {
          title: "Lead Full-Stack Developer",
          company: "TechCorp Solutions",
          period: "Jan 2023 — Present",
          description:
            "Led end-to-end web projects, from design to deployment, with strong focus on performance and business value.",
        },
        {
          title: "Senior Full-Stack Developer",
          company: "Innovation Labs",
          period: "Mar 2020 — Dec 2022",
          description:
            "Designed critical product features, improved user experience, and supported cross-functional teams.",
        },
        {
          title: "Full-Stack Developer",
          company: "StartupHub Inc.",
          period: "Jun 2019 — Feb 2020",
          description:
            "Built MVP products and delivered rapid iterations based on user feedback to accelerate traction.",
        },
      ],
    },
    portfolio: {
      title: "Portfolio",
      confidential: "Confidential project",
      items: [],
    },
    skills: {
      title: "Skills",
      groups: [
        {
          label: "Frontend",
          items: [
            "React.js & Next.js",
            "TypeScript & JavaScript",
            "Tailwind CSS",
            "HTML5 & Responsive Design",
          ],
        },
        {
          label: "Backend",
          items: [
            "Node.js & Express.js",
            "RESTful APIs & GraphQL",
            "PostgreSQL & MongoDB",
            "Authentication & Authorization",
          ],
        },
        {
          label: "DevOps & Tools",
          items: [
            "Git & GitHub",
            "Docker & CI/CD",
            "Vercel & AWS",
            "Jest & Testing Library",
          ],
        },
      ],
      softTitle: "Soft Skills",
      softSkills: [
        {
          title: "Communication",
          description:
            "Ability to explain complex technical concepts clearly to both technical and non-technical stakeholders.",
        },
        {
          title: "Teamwork",
          description:
            "Effective collaboration with cross-functional teams and active contribution to shared project goals.",
        },
        {
          title: "Problem Solving",
          description:
            "Analytical and creative approach to identifying and solving complex technical challenges.",
        },
        {
          title: "Adaptability",
          description:
            "Fast learner, comfortable adapting to new technologies and changing environments.",
        },
        {
          title: "Time Management",
          description:
            "Strong prioritization and deadline discipline in agile environments.",
        },
        {
          title: "Leadership",
          description:
            "Mentoring junior developers and driving initiatives to improve team processes.",
        },
      ],
    },
    contact: {
      title: "Contact",
      description:
        "Hiring a full-stack developer or launching a digital product? Share your goals, timeline, and context, and I will propose a concrete approach and clear action plan within 24 hours.",
      email: "kg.geku@gmail.com",
      linkedin: "linkedin.com/in/hermangeku",
      github: "github.com/hermangeku",
    },
    footer: "© 2026 Herman Geku. All rights reserved.",
    xmas: {
      message: "Happy Holidays!",
      dismiss: "Dismiss holiday banner",
    },
  },
};
