export type PortfolioItem = {
  href?: string;
  confidential?: boolean;
  period?: string;
  title: {
    fr: string;
    en: string;
  };
  description: {
    fr: string;
    en: string;
  };
};

export const portfolioItems: PortfolioItem[] = [
  {
    href: "https://santukanda.org/",
    title: {
      fr: "Santukanda",
      en: "Santukanda",
    },
    description: {
      fr: "Santu Kanda est la plateforme gratuite dédiée aux chorales et paroisses pour composer, organiser et partager facilement leurs feuillets liturgiques.",
      en: "Santu Kanda is the free platform dedicated to choirs and parishes for composing, organizing and easily sharing their liturgical sheets.",
    },
  },
  {
    href: "https://ecommerce-demo.vercel.app",
    title: {
      fr: "Plateforme E-commerce",
      en: "E-commerce Platform",
    },
    description: {
      fr: "Plateforme complete avec paiements, gestion de stock et tableau de bord admin pour maximiser les ventes et simplifier les operations.",
      en: "Complete platform with payments, inventory management, and an admin dashboard to maximize sales and streamline operations.",
    },
  },
  {
    href: "https://task-manager-demo.vercel.app",
    title: {
      fr: "Gestionnaire de Taches",
      en: "Task Manager",
    },
    description: {
      fr: "Outil collaboratif temps reel pour centraliser les priorites, fluidifier la communication et livrer plus vite en equipe.",
      en: "Real-time collaborative tool to centralize priorities, improve communication, and ship faster as a team.",
    },
  },
  {
    href: "https://analytics-dashboard-demo.vercel.app",
    title: {
      fr: "Tableau de Bord Analytics",
      en: "Analytics Dashboard",
    },
    description: {
      fr: "Dashboard de donnees en temps reel avec visualisations claires pour accelerer la prise de decision.",
      en: "Real-time analytics dashboard with clear visualizations to speed up decision-making.",
    },
  },
  {
    href: "https://github.com/hermangeku/restful-api",
    title: {
      fr: "API RESTful",
      en: "API RESTful",
    },
    description: {
      fr: "Backend evolutif avec authentification securisee et documentation claire pour integrer plus rapidement.",
      en: "Scalable backend with secure authentication and clear documentation for faster integrations.",
    },
  },
  {
    href: "https://github.com/hermangeku/mobile-app",
    title: {
      fr: "Application Mobile",
      en: "Mobile Application",
    },
    description: {
      fr: "App React Native multiplateforme avec synchronisation hors ligne pour une experience fiable sur le terrain.",
      en: "Cross-platform React Native app with offline sync for reliable field usage.",
    },
  },
];
