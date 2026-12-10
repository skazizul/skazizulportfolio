const env = import.meta.env;
const basePath = env.BASE_URL || "/";
const websiteDomain = (
  env.VITE_SITE_URL || "https://your-domain.example"
).replace(/\/$/, "");

const assetPath = (fileName) =>
  `${basePath}${fileName.replace(/^\//, "")}`;

export const siteConfig = {
  person: {
    name: "Sk Azizul Hosen",
    jobTitle: "Java Backend Developer",
    location: "Bankura, West Bengal, India",
  },
  basePath,
  githubUsername: "skazizul",
  githubCalendarColor: "34d399",
  websiteDomain,
  cvPath: assetPath("Aziz_CV.pdf"),
  links: {
    github: "https://github.com/skazizul",
    linkedin: "https://www.linkedin.com/in/sk-azizul-hosen/",
    email: "skajijulhosen294@gmail.com",
  },
  analytics: {
    provider: "Umami",
    scriptUrl: env.VITE_UMAMI_SCRIPT_URL || "",
    websiteId: env.VITE_UMAMI_WEBSITE_ID || "",
    consentRequired: env.VITE_ANALYTICS_CONSENT_REQUIRED === "true",
  },
  contact: {
    provider: "Formspree",
    endpoint:
      env.VITE_FORMSPREE_ENDPOINT || "https://formspree.io/f/mjyrvdlw",
  },
  seo: {
    defaultTitle: "Azizul Hosen | Java Backend Developer",
    defaultDescription:
      "Portfolio of Azizul Hosen, a Java Backend Developer focused on Spring Boot, REST APIs, MySQL and practical software engineering.",
    keywords:
      "Azizul Hosen, Java Backend Developer, Spring Boot Developer, Java Developer, REST API, MySQL, React portfolio",
  },
  projects: {
    shopSphere: {
      github: "https://github.com/skazizul/ecommerce.git",
      // TODO: Replace with the published ShopSphere live demo URL.
      demo: "",
    },
    devFlow: {
      github: "https://github.com/skazizul/Hotel-Reservation-System.git",
      // TODO: Replace with the published DevFlow live demo URL.
      demo: "",
    },
  },
};
