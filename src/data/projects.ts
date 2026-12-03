import type { Project } from "./types";
import { curarag } from "./case-studies/curarag";
import { awsSegmentation } from "./case-studies/aws-segmentation";
import { fmcgPlatform } from "./case-studies/fmcg-platform";
import { songAnalyzer } from "./case-studies/song-analyzer";
import { haritha } from "./case-studies/haritha";
import { luxeStudio } from "./case-studies/luxe-studio";
import { aquaguard } from "./case-studies/aquaguard";
import { fleetManager } from "./case-studies/fleet-manager";
import { semanticSearch } from "./case-studies/semantic-search";

export const projects: Project[] = [
  {
    id: "curarag",
    part: "SW-CRAG",
    title: "CuraRAG",
    area: "Research",
    line: "Medical question answering that checks the evidence before it answers.",
    description:
      "Final-year research project. Retrieval runs over more than 6 million medical records, then a validation step scores the evidence and limits what the model may say when the evidence is weak.",
    stack: ["Python", "FAISS", "Sentence Transformers", "LLMs", "Prompt Engineering", "Semantic Scholar API", "MIRIAD Dataset"],
    links: [{ label: "Source", href: "https://github.com/Senash0813/MediRAG" }],
    caseStudy: curarag,
  },
  {
    id: "aws-segmentation",
    part: "SW-AWSE",
    title: "AWS customer segmentation",
    area: "Data engineering",
    line: "E-commerce transactions turned into customer segments behind a prediction API.",
    description:
      "S3, Glue and Athena build customer-level features, K-Means groups customers, and the trained model serves from Lambda behind API Gateway, packaged in Docker on ECR.",
    stack: ["AWS S3", "AWS Glue", "Amazon Athena", "PySpark", "Scikit-learn", "K-Means", "Docker", "AWS Lambda", "Amazon ECR", "API Gateway"],
    links: [{ label: "Source", href: "https://github.com/SajanaWaidyarathna/ecommerce-analytics-project" }],
    caseStudy: awsSegmentation,
  },
  {
    id: "fmcg-platform",
    part: "SW-FMCG",
    title: "FMCG data platform",
    area: "Data engineering",
    line: "One Databricks platform for a parent company and its subsidiary.",
    description:
      "Bronze, Silver and Gold pipelines merge both companies' customers, products, pricing and orders, with incremental fact tables, dimensional models and dashboards.",
    stack: ["Databricks", "PySpark", "Delta Lake", "SQL", "Python", "Databricks AI/BI"],
    links: [],
    caseStudy: fmcgPlatform,
  },
  {
    id: "song-analyzer",
    part: "SW-SONG",
    title: "Song meaning analyzer",
    area: "Applied AI",
    line: "Do listeners understand a song? Lyrics compared with YouTube comments.",
    description:
      "Pulls lyrics from Genius and comments from YouTube, then scores how closely the audience's reading matches the song on emotion and theme.",
    stack: ["Python", "Flask", "YouTube API", "Genius API", "Sentence Transformers", "Scikit-learn", "LM Studio", "Mistral 7B"],
    links: [],
    caseStudy: songAnalyzer,
  },
  {
    id: "haritha",
    part: "SW-HRMS",
    title: "Haritha Rice Mill",
    area: "Client system",
    line: "Management system for a working rice mill.",
    description:
      "An end-to-end rice mill management platform independently led and developed to digitize customer management, paddy orders, processing workflows, rice collections, expenses, notifications, and business reporting, with contributions from a project collaborator.",
    descriptionLink: { text: "a project collaborator", href: "https://thilina.dev/" },
    stack: ["Next.js", "React", "TypeScript", "MongoDB", "Mongoose", "JWT", "Firebase Cloud Messaging", "Tailwind CSS"],
    links: [
      { label: "Live", href: "https://haritha-repo-1.vercel.app/login" },
      { label: "Source", href: "https://github.com/SajanaWaidyarathna/haritha-repo-1" },
    ],
    caseStudy: haritha,
  },
  {
    id: "luxe-studio",
    part: "SW-LUXE",
    title: "Luxe Studio",
    area: "Full stack",
    line: "Salon booking: customers book appointments, staff manage services.",
    description:
      "Customers book appointments online; administrators manage services and business workflows.",
    stack: ["Next.js", "NestJS", "TypeScript", "PostgreSQL", "JWT", "TypeORM"],
    links: [{ label: "Source", href: "https://github.com/SajanaWaidyarathna/Studio-LUXE" }],
    caseStudy: luxeStudio,
  },
  {
    id: "aquaguard",
    part: "SW-AQGD",
    title: "AquaGuard",
    area: "IoT and ML",
    line: "ESP32 sensors and a model that flags fish stress early.",
    description:
      "Tank readings stream to a FastAPI service; a trained model predicts stress risk and recommends changes to the water.",
    stack: ["ESP32", "React", "FastAPI", "MongoDB", "Python", "Machine Learning"],
    links: [
      { label: "Source", href: "https://github.com/Senash0813/prediction-system-for-aquarium-tanks" },
      { label: "Demo video", href: "https://drive.google.com/file/d/1ncS4Uu3UUuOIqgTWrWcF-jpx0a8N6dD2/view?usp=drive_link" },
    ],
    caseStudy: aquaguard,
  },
  {
    id: "fleet-manager",
    part: "SW-FLET",
    title: "Fleet Manager",
    area: "Full stack",
    line: "Dispatch, driver schedules, maintenance and costs for a transport business.",
    description:
      "Digitizes vehicle dispatch, driver scheduling, maintenance tracking and operating expenses for a transport business.",
    stack: ["Next.js", "Node.js", "MongoDB", "React", "REST APIs", "Tailwind CSS"],
    links: [
      { label: "Live", href: "https://fleet-manager-23.vercel.app/" },
      { label: "Source", href: "https://github.com/SajanaWaidyarathna/vehicle" },
    ],
    caseStudy: fleetManager,
  },
  {
    id: "semantic-search",
    part: "SW-SEMS",
    title: "Semantic movie search",
    area: "Applied AI",
    line: "Describe the plot, get the film.",
    description:
      "Finds movies from a description of the plot or theme instead of title keywords, using sentence embeddings in Elasticsearch.",
    stack: ["Python", "Streamlit", "Elasticsearch", "Sentence Transformers", "Vector Search", "NLP"],
    links: [{ label: "Source", href: "https://github.com/HatakeKakashiD/Sementic-Search-Engine" }],
    caseStudy: semanticSearch,
  },
];

export const statusOf = (project: Project) =>
  project.links.some((link) => link.label === "Live")
    ? "Live"
    : project.links.some((link) => link.label === "Source")
      ? "Source"
      : "No link";
