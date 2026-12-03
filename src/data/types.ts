export type CaseStudySection = {
  heading: string;
  body?: string[];
  list?: string[];
  table?: { head: string[]; rows: string[][] };
};

export type CaseStudy = {
  sections: CaseStudySection[];
};

export type ProjectLink = { label: "Live" | "Source" | "Demo video"; href: string };

export type Project = {
  id: string;
  part: string;
  title: string;
  area: string;
  line: string;
  description: string;
  descriptionLink?: { text: string; href: string };
  stack: string[];
  links: ProjectLink[];
  caseStudy: CaseStudy;
};
