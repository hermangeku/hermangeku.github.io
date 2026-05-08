import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import {
  Code,
  Database,
  Download,
  ExternalLink,
  Github,
  Globe,
  Languages,
  Linkedin,
  Mail,
  Server,
  Terminal,
} from "lucide-react";
import { useEffect, useState } from "react";

// Simple Link fallback for Vite/SPA
const Link = ({ href, children, ...props }: any) => {
  return (
    <a href={href} {...props}>
      {children}
    </a>
  );
};

import { ModeToggle } from "@/components/mode-toggle";

export default function PortfolioPage() {
  const [language, setLanguage] = useState<"fr" | "en">("fr");
  const isFr = language === "fr";

  useEffect(() => {
    document.documentElement.lang = language;
  }, [language]);

  return (
    <div className="min-h-screen bg-background text-foreground">
      <div className="mx-auto max-w-[1200px] px-6 py-8 md:py-12">
        <header className="mb-8 flex justify-end gap-3">
          <Button
            variant="outline"
            size="sm"
            onClick={() => setLanguage(isFr ? "en" : "fr")}
            className="gap-2"
          >
            <Languages className="h-4 w-4" />
            {isFr ? "EN" : "FR"}
          </Button>
          <ModeToggle />
        </header>
        {/* Hero Section */}
        <section className="mb-24 flex flex-col items-center gap-8 md:flex-row md:gap-16">
          <div className="shrink-0">
            <Avatar className="h-64 w-64 border-4 border-border">
              <AvatarImage
                src="/professional-developer-portrait.jpeg"
                alt="Profile"
              />
              <AvatarFallback className="text-4xl">HG</AvatarFallback>
            </Avatar>
          </div>

          <div className="flex-1 space-y-6 text-center md:text-left">
            <div>
              <h1 className="text-balance text-4xl font-bold tracking-tight md:text-5xl">
                {isFr
                  ? "J'aide les entreprises a lancer des produits web fiables et rentables."
                  : "I help companies launch reliable and profitable web products."}
              </h1>
              <p className="mt-2 text-2xl font-medium text-muted-foreground md:text-3xl">
                {isFr
                  ? "Herman Geku - Developpeur Full-Stack React, Next.js, Node.js"
                  : "Herman Geku - Full-Stack Developer React, Next.js, Node.js"}
              </p>
            </div>

            <p className="text-pretty text-base leading-relaxed text-muted-foreground md:text-lg">
              {isFr
                ? "Je conçois des applications rapides, intuitives et maintenables qui transforment des idees en resultats mesurables: plus d'utilisateurs actifs, une meilleure conversion et des workflows simplifies pour les equipes."
                : "I build fast, intuitive, and maintainable applications that turn ideas into measurable outcomes: higher user engagement, better conversion, and streamlined team workflows."}
            </p>

            <div className="flex flex-col gap-3 sm:flex-row sm:justify-center md:justify-start">
              <Link
                href="https://wa.me/+243817877472"
                target="_blank"
                rel="noopener noreferrer"
              >
                <Button
                  variant="outline"
                  className="group bg-transparent border-[#25D366] text-[#25D366] hover:bg-[#25D366] hover:text-white transition-colors"
                >
                  <svg
                    viewBox="0 0 24 24"
                    className="mr-2 h-4 w-4 fill-current"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z" />
                  </svg>
                  {isFr
                    ? "Discutons de votre projet"
                    : "Let's discuss your project"}
                </Button>
              </Link>
              <Link href="/cv-herman-geku.pdf" download>
                <Button
                  variant="outline"
                  className="group bg-transparent border-primary text-primary hover:bg-primary hover:text-primary-foreground dark:border-primary dark:text-primary dark:hover:bg-primary dark:hover:text-primary-foreground transition-colors"
                >
                  <Download className="mr-2 h-4 w-4" />
                  {isFr ? "Voir mon CV" : "Download Resume"}
                </Button>
              </Link>
            </div>
          </div>
        </section>

        {/* About & Experience Section */}
        <section className="mb-24 grid gap-12 md:grid-cols-2">
          {/* About Me */}
          <div className="space-y-6">
            <h2 className="text-2xl font-bold">
              {isFr ? "A propos" : "About"}
            </h2>

            <div className="space-y-4 text-muted-foreground leading-relaxed">
              <p>
                {isFr
                  ? "Developpeur full-stack avec 5+ ans d'experience, je construis des interfaces claires et des backends robustes pour des startups, PME et equipes produit qui veulent livrer vite sans sacrifier la qualite."
                  : "Full-stack developer with 5+ years of experience, I build clear user interfaces and robust backends for startups, SMEs, and product teams that need to ship fast without sacrificing quality."}
              </p>

              <p>
                {isFr
                  ? "Mon approche est orientee impact: cadrage des besoins, choix techniques pertinents, implementation propre et suivi des performances. Je priorise toujours la lisibilite du code, les tests utiles et l'evolutivite du produit."
                  : "My approach is impact-driven: requirement framing, pragmatic technical decisions, clean implementation, and performance monitoring. I consistently prioritize code readability, useful tests, and long-term scalability."}
              </p>

              <p>
                {isFr
                  ? "Si vous cherchez un profil capable de dialoguer avec le business, le design et la technique pour faire avancer un produit concretement, nous pouvons collaborer efficacement."
                  : "If you need someone who can align business, design, and engineering to move a product forward, we will work very effectively together."}
              </p>
            </div>

            {/* <Button variant="ghost" className="group">
              En savoir plus
              <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
            </Button> */}
          </div>

          {/* Past Experience */}
          <div className="space-y-6">
            <h2 className="text-2xl font-bold">
              {isFr ? "Experience" : "Experience"}
            </h2>

            <div className="space-y-8">
              {/* Experience Item 1 */}
              <div className="space-y-2">
                <h3 className="font-semibold">
                  {isFr
                    ? "Lead Developer Full-Stack"
                    : "Lead Full-Stack Developer"}
                </h3>
                <p className="text-sm text-muted-foreground">
                  TechCorp Solutions
                </p>
                <p className="text-sm text-muted-foreground">
                  {isFr ? "Jan 2023" : "Jan 2023"}{" "}
                  <span className="mx-2">·</span> {isFr ? "Present" : "Present"}
                </p>
                <p className="text-sm text-muted-foreground">
                  {isFr
                    ? "Pilotage de projets web de bout en bout, de la conception au deploiement, avec un focus sur la performance et la valeur metier."
                    : "Led end-to-end web projects, from design to deployment, with strong focus on performance and business value."}
                </p>
              </div>

              {/* Experience Item 2 */}
              <div className="space-y-2">
                <h3 className="font-semibold">
                  {isFr
                    ? "Developpeur Full-Stack Senior"
                    : "Senior Full-Stack Developer"}
                </h3>
                <p className="text-sm text-muted-foreground">Innovation Labs</p>
                <p className="text-sm text-muted-foreground">
                  {isFr ? "Mar 2020" : "Mar 2020"}{" "}
                  <span className="mx-2">·</span>{" "}
                  {isFr ? "Dec 2022" : "Dec 2022"}
                </p>
                <p className="text-sm text-muted-foreground">
                  {isFr
                    ? "Conception de fonctionnalites critiques, optimisation de l'experience utilisateur et accompagnement d'equipes pluridisciplinaires."
                    : "Designed critical product features, improved user experience, and supported cross-functional teams."}
                </p>
              </div>

              {/* Experience Item 3 */}
              <div className="space-y-2">
                <h3 className="font-semibold">
                  {isFr ? "Developpeur Full-Stack" : "Full-Stack Developer"}
                </h3>
                <p className="text-sm text-muted-foreground">StartupHub Inc.</p>
                <p className="text-sm text-muted-foreground">
                  {isFr ? "Jun 2019" : "Jun 2019"}{" "}
                  <span className="mx-2">·</span>{" "}
                  {isFr ? "Feb 2020" : "Feb 2020"}
                </p>
                <p className="text-sm text-muted-foreground">
                  {isFr
                    ? "Mise en place de produits MVP et iterations rapides basees sur les retours utilisateurs pour accelerer la traction."
                    : "Built MVP products and delivered rapid iterations based on user feedback to accelerate traction."}
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Portfolio Section */}
        <section className="mb-24">
          <h2 className="mb-8 text-2xl font-bold">
            {isFr ? "Portfolio" : "Portfolio"}
          </h2>

          <div className="space-y-4">
            <Link
              href="https://ecommerce-demo.vercel.app"
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-baseline gap-3 border-l-2 border-border pl-4 py-2 transition-colors hover:border-foreground"
            >
              <h3 className="font-semibold group-hover:text-foreground">
                {isFr ? "Plateforme E-commerce" : "E-commerce Platform"}
              </h3>
              <ExternalLink className="h-4 w-4 text-muted-foreground opacity-0 transition-opacity group-hover:opacity-100" />
              <span className="text-sm text-muted-foreground">·</span>
              <p className="text-sm text-muted-foreground">
                {isFr
                  ? "Plateforme complete avec paiements, gestion de stock et tableau de bord admin pour maximiser les ventes et simplifier les operations."
                  : "Complete platform with payments, inventory management, and an admin dashboard to maximize sales and streamline operations."}
              </p>
            </Link>

            <Link
              href="https://task-manager-demo.vercel.app"
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-baseline gap-3 border-l-2 border-border pl-4 py-2 transition-colors hover:border-foreground"
            >
              <h3 className="font-semibold group-hover:text-foreground">
                {isFr ? "Gestionnaire de Taches" : "Task Manager"}
              </h3>
              <ExternalLink className="h-4 w-4 text-muted-foreground opacity-0 transition-opacity group-hover:opacity-100" />
              <span className="text-sm text-muted-foreground">·</span>
              <p className="text-sm text-muted-foreground">
                {isFr
                  ? "Outil collaboratif temps reel pour centraliser les priorites, fluidifier la communication et livrer plus vite en equipe."
                  : "Real-time collaborative tool to centralize priorities, improve communication, and ship faster as a team."}
              </p>
            </Link>

            <Link
              href="https://analytics-dashboard-demo.vercel.app"
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-baseline gap-3 border-l-2 border-border pl-4 py-2 transition-colors hover:border-foreground"
            >
              <h3 className="font-semibold group-hover:text-foreground">
                {isFr ? "Tableau de Bord Analytics" : "Analytics Dashboard"}
              </h3>
              <ExternalLink className="h-4 w-4 text-muted-foreground opacity-0 transition-opacity group-hover:opacity-100" />
              <span className="text-sm text-muted-foreground">·</span>
              <p className="text-sm text-muted-foreground">
                {isFr
                  ? "Dashboard de donnees en temps reel avec visualisations claires pour accelerer la prise de decision."
                  : "Real-time analytics dashboard with clear visualizations to speed up decision-making."}
              </p>
            </Link>

            <Link
              href="https://github.com/hermangeku/restful-api"
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-baseline gap-3 border-l-2 border-border pl-4 py-2 transition-colors hover:border-foreground"
            >
              <h3 className="font-semibold group-hover:text-foreground">
                API RESTful
              </h3>
              <ExternalLink className="h-4 w-4 text-muted-foreground opacity-0 transition-opacity group-hover:opacity-100" />
              <span className="text-sm text-muted-foreground">·</span>
              <p className="text-sm text-muted-foreground">
                {isFr
                  ? "Backend evolutif avec authentification securisee et documentation claire pour integrer plus rapidement."
                  : "Scalable backend with secure authentication and clear documentation for faster integrations."}
              </p>
            </Link>

            <Link
              href="https://github.com/hermangeku/mobile-app"
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-baseline gap-3 border-l-2 border-border pl-4 py-2 transition-colors hover:border-foreground"
            >
              <h3 className="font-semibold group-hover:text-foreground">
                {isFr ? "Application Mobile" : "Mobile Application"}
              </h3>
              <ExternalLink className="h-4 w-4 text-muted-foreground opacity-0 transition-opacity group-hover:opacity-100" />
              <span className="text-sm text-muted-foreground">·</span>
              <p className="text-sm text-muted-foreground">
                {isFr
                  ? "App React Native multiplateforme avec synchronisation hors ligne pour une experience fiable sur le terrain."
                  : "Cross-platform React Native app with offline sync for reliable field usage."}
              </p>
            </Link>
          </div>
        </section>

        {/* Skills Section */}
        <section className="mb-24 grid gap-12 md:grid-cols-2">
          {/* Technical Skills */}
          <div className="space-y-6">
            <h2 className="text-2xl font-bold">
              {isFr ? "Competences Techniques" : "Technical Skills"}
            </h2>

            <div className="space-y-6">
              <div>
                <h3 className="mb-3 font-semibold text-sm uppercase tracking-wide text-muted-foreground">
                  {isFr ? "Frontend" : "Frontend"}
                </h3>
                <ul className="space-y-2 text-foreground">
                  <li>React.js & Next.js</li>
                  <li>TypeScript & JavaScript (ES6+)</li>
                  <li>
                    {isFr
                      ? "Tailwind CSS & CSS-in-JS"
                      : "Tailwind CSS & CSS-in-JS"}
                  </li>
                  <li>
                    {isFr
                      ? "HTML5 & Responsive Design"
                      : "HTML5 & Responsive Design"}
                  </li>
                </ul>
              </div>

              <div>
                <h3 className="mb-3 font-semibold text-sm uppercase tracking-wide text-muted-foreground">
                  {isFr ? "Backend" : "Backend"}
                </h3>
                <ul className="space-y-2 text-foreground">
                  <li>Node.js & Express.js</li>
                  <li>RESTful APIs & GraphQL</li>
                  <li>PostgreSQL & MongoDB</li>
                  <li>
                    {isFr
                      ? "Authentication & Authorization"
                      : "Authentication & Authorization"}
                  </li>
                </ul>
              </div>

              <div>
                <h3 className="mb-3 font-semibold text-sm uppercase tracking-wide text-muted-foreground">
                  {isFr ? "DevOps & Outils" : "DevOps & Tools"}
                </h3>
                <ul className="space-y-2 text-foreground">
                  <li>Git & GitHub</li>
                  <li>Docker & CI/CD</li>
                  <li>Vercel & AWS</li>
                  <li>Jest & Testing Library</li>
                </ul>
              </div>
            </div>
          </div>

          {/* Soft Skills */}
          <div className="space-y-6">
            <h2 className="text-2xl font-bold">
              {isFr ? "Competences Relationnelles" : "Soft Skills"}
            </h2>

            <div className="space-y-4">
              <div className="space-y-2">
                <h3 className="font-semibold">
                  {isFr ? "Communication" : "Communication"}
                </h3>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  {isFr
                    ? "Capacite a expliquer des concepts techniques complexes de maniere claire et accessible a tous les niveaux."
                    : "Ability to explain complex technical concepts clearly to both technical and non-technical stakeholders."}
                </p>
              </div>

              <div className="space-y-2">
                <h3 className="font-semibold">
                  {isFr ? "Travail d'equipe" : "Teamwork"}
                </h3>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  {isFr
                    ? "Collaboration efficace avec les equipes multidisciplinaires et contribution active aux projets collectifs."
                    : "Effective collaboration with cross-functional teams and active contribution to shared project goals."}
                </p>
              </div>

              <div className="space-y-2">
                <h3 className="font-semibold">
                  {isFr ? "Resolution de problemes" : "Problem Solving"}
                </h3>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  {isFr
                    ? "Approche analytique et creative pour identifier et resoudre les defis techniques complexes."
                    : "Analytical and creative approach to identifying and solving complex technical challenges."}
                </p>
              </div>

              <div className="space-y-2">
                <h3 className="font-semibold">
                  {isFr ? "Adaptabilite" : "Adaptability"}
                </h3>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  {isFr
                    ? "Apprentissage rapide de nouvelles technologies et adaptation aux environnements en constante evolution."
                    : "Fast learner, comfortable adapting to new technologies and changing environments."}
                </p>
              </div>

              <div className="space-y-2">
                <h3 className="font-semibold">
                  {isFr ? "Gestion du temps" : "Time Management"}
                </h3>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  {isFr
                    ? "Organisation efficace des priorites et respect des delais dans un environnement agile."
                    : "Strong prioritization and deadline discipline in agile environments."}
                </p>
              </div>

              <div className="space-y-2">
                <h3 className="font-semibold">
                  {isFr ? "Leadership" : "Leadership"}
                </h3>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  {isFr
                    ? "Mentorat des developpeurs juniors et prise d'initiatives pour ameliorer les processus d'equipe."
                    : "Mentoring junior developers and driving initiatives to improve team processes."}
                </p>
              </div>
            </div>
          </div>
        </section>

        <section className="mb-24">
          <h2 className="mb-8 text-2xl font-bold">
            {isFr ? "Contact" : "Contact"}
          </h2>

          <div className="grid gap-12 md:grid-cols-1">
            <div className="space-y-6">
              <p className="leading-relaxed text-muted-foreground">
                {isFr
                  ? "Vous recrutez un developpeur full-stack ou vous lancez un produit digital ? Ecrivez-moi avec votre objectif, vos delais et votre contexte: je vous propose une approche concrete et un plan d'action clair sous 24h."
                  : "Hiring a full-stack developer or launching a digital product? Share your goals, timeline, and context, and I will propose a concrete approach and clear action plan within 24 hours."}
              </p>

              <div className="space-y-4">
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-full bg-accent">
                    <Mail className="h-5 w-5 text-foreground" />
                  </div>
                  <div>
                    <p className="text-sm font-semibold">
                      {isFr ? "Email" : "Email"}
                    </p>
                    <Link
                      href="mailto:herman.geku@example.com"
                      className="text-sm text-muted-foreground hover:text-foreground"
                    >
                      herman.geku@example.com
                    </Link>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-full bg-accent">
                    <Linkedin className="h-5 w-5 text-foreground" />
                  </div>
                  <div>
                    <p className="text-sm font-semibold">
                      {isFr ? "LinkedIn" : "LinkedIn"}
                    </p>
                    <Link
                      href="https://linkedin.com/in/hermangeku"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-sm text-muted-foreground hover:text-foreground"
                    >
                      linkedin.com/in/hermangeku
                    </Link>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-full bg-accent">
                    <Github className="h-5 w-5 text-foreground" />
                  </div>
                  <div>
                    <p className="text-sm font-semibold">
                      {isFr ? "GitHub" : "GitHub"}
                    </p>
                    <Link
                      href="https://github.com/hermangeku"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-sm text-muted-foreground hover:text-foreground"
                    >
                      github.com/hermangeku
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Tech Stack Icons */}
        <section className="mb-16">
          <div className="flex flex-wrap items-center justify-center gap-8 rounded-2xl bg-accent/50 px-8 py-12">
            <div className="flex flex-col items-center gap-2">
              <Code className="h-8 w-8 text-muted-foreground" />
              <span className="text-xs text-muted-foreground">Frontend</span>
            </div>
            <div className="flex flex-col items-center gap-2">
              <Server className="h-8 w-8 text-muted-foreground" />
              <span className="text-xs text-muted-foreground">Backend</span>
            </div>
            <div className="flex flex-col items-center gap-2">
              <Database className="h-8 w-8 text-muted-foreground" />
              <span className="text-xs text-muted-foreground">Database</span>
            </div>
            <div className="flex flex-col items-center gap-2">
              <Terminal className="h-8 w-8 text-muted-foreground" />
              <span className="text-xs text-muted-foreground">
                {isFr ? "DevOps" : "DevOps"}
              </span>
            </div>
            <div className="flex flex-col items-center gap-2">
              <Globe className="h-8 w-8 text-muted-foreground" />
              <span className="text-xs text-muted-foreground">API</span>
            </div>
          </div>
        </section>

        {/* Contact Footer */}
        <footer className="border-t border-border pt-24 text-center">
          <p className="text-sm text-muted-foreground">
            {isFr
              ? "© 2026 Herman Geku. Tous droits reserves."
              : "© 2026 Herman Geku. All rights reserved."}
          </p>
        </footer>
      </div>
    </div>
  );
}
