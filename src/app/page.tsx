import Image from "next/image";
import Band from "@/components/datasheet/Band";
import BlockDiagram from "@/components/datasheet/BlockDiagram";
import DeviceTable from "@/components/datasheet/DeviceTable";
import SectionHeading from "@/components/datasheet/SectionHeading";
import { profile } from "@/data/profile";

const features = [
  "Retrieval-augmented generation, NLP, embeddings and vector search",
  "Data pipelines on AWS and Databricks",
  "Full-stack apps in Next.js, NestJS, MongoDB and PostgreSQL",
];

const applications = [
  "Software, AI and data engineering roles",
  "Management systems built for businesses",
  "RAG, question answering and semantic search projects",
  "Data pipelines and dashboards",
];

const experience = [
  {
    date: "2026",
    change:
      "Co-authored “CardioRAG: Toward Trustworthy Medical Question Answering through Hypothetical Document and Instruction-Aware Embedding”, ICHORA 2026 (International Congress on Human-Computer Interaction, Optimization and Robotic Applications).",
  },
  {
    date: "Jun 2025 to Jan 2026",
    change:
      "Data Science Intern, Infinity AI (Pvt) Ltd. Built NLP and AI data solutions in Python; worked on machine learning workflows, embeddings and data preprocessing pipelines; took part in AI product development and experiments.",
  },
];

const contacts = [
  { label: "Email", value: profile.email, href: `mailto:${profile.email}` },
  { label: "LinkedIn", value: "sajana-waidyarathna", href: profile.linkedin },
  { label: "GitHub", value: "SajanaWaidyarathna", href: profile.github },
];

export default function Home() {
  return (
    <>
      <Band />
      <main className="pb-16">
        <div className="mx-auto max-w-6xl px-5 md:px-8">
          <p className="animate-enter-rise pt-6 text-2xl leading-tight font-extrabold tracking-tight [--d:420ms] md:text-3xl">
            Retrieval, data and full-stack engineer, co-author of an ICHORA 2026 paper
          </p>

          <div className="grid gap-8 py-6 md:grid-cols-3 md:gap-7">
            <section aria-labelledby="what-i-do" className="animate-enter-rise [--d:560ms]">
              <SectionHeading number={1} id="what-i-do" draw="[--d:600ms]">
                What I do
              </SectionHeading>
              <ul className="list-outside list-disc space-y-1.5 pl-5">
                {features.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </section>
            <section aria-labelledby="open-to" className="animate-enter-rise [--d:640ms]">
              <SectionHeading number={2} id="open-to" draw="[--d:680ms]">
                Open to
              </SectionHeading>
              <ul className="list-outside list-disc space-y-1.5 pl-5">
                {applications.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </section>
            <section aria-labelledby="about" className="animate-enter-rise [--d:720ms]">
              <SectionHeading number={3} id="about" draw="[--d:760ms]">
                About
              </SectionHeading>
              <Image
                src="/profile.png"
                alt="Sajana Waidyarathna"
                width={112}
                height={112}
                priority
                className="float-right mb-2 ml-4 size-28 object-cover"
              />
              <p className="mb-3">
                I build AI systems, mostly retrieval and language models, and the
                full-stack software that puts them to work.
              </p>
              <p>
                I&apos;m a Data Science graduate. My final-year research was a medical
                RAG system that checks its evidence before answering, and I
                co-authored a medical question answering paper at ICHORA 2026. I also build business
                software, including a management system for a working rice mill.
              </p>
            </section>
          </div>

          <div className="grid gap-6 pb-10 md:grid-cols-[minmax(0,1.5fr)_minmax(0,1fr)] md:gap-7">
            <section aria-labelledby="skills" className="animate-enter-rise border border-rule p-4 [--d:860ms]">
              <SectionHeading number={4} id="skills">
                Skills
              </SectionHeading>
              <BlockDiagram />
            </section>
            <section aria-labelledby="contact" className="animate-enter-rise border border-rule p-4 [--d:920ms]">
              <SectionHeading number={5} id="contact">
                Contact
              </SectionHeading>
              <dl>
                {contacts.map((item) => (
                  <div
                    key={item.label}
                    className="grid gap-0.5 border-b border-rule py-2.5 last:border-b-0 sm:grid-cols-[6rem_minmax(0,1fr)] sm:gap-0"
                  >
                    <dt className="font-bold">{item.label}</dt>
                    <dd>
                      <a
                        href={item.href}
                        className="font-semibold break-all text-accent underline decoration-1 hover:decoration-2"
                      >
                        {item.value}
                      </a>
                    </dd>
                  </div>
                ))}
              </dl>
            </section>
          </div>
        </div>

        <DeviceTable />

        <div className="mx-auto max-w-6xl px-5 pt-12 md:px-8">
          <section aria-labelledby="experience">
            <SectionHeading number={8} id="experience">
              Experience
            </SectionHeading>
            <div className="overflow-x-auto">
              <table className="w-full border-collapse">
                <thead>
                  <tr>
                    <th scope="col" className="border-b-[1.5px] md:w-48 border-ink px-2 py-1.5 text-left font-bold">
                      When
                    </th>
                    <th scope="col" className="border-b-[1.5px] border-ink px-2 py-1.5 text-left font-bold">
                      What
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {experience.map((row) => (
                    <tr key={row.date}>
                      <td className="border-b border-rule px-2 py-2.5 align-top md:whitespace-nowrap">
                        {row.date}
                      </td>
                      <td className="border-b border-rule px-2 py-2.5 align-top">
                        <p className="max-w-prose">{row.change}</p>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>

          <section aria-labelledby="work-with-me" className="mt-12 border-t-2 border-band-line pt-6">
            <SectionHeading number={9} id="work-with-me">
              Work with me
            </SectionHeading>
            <p className="max-w-prose">
              For roles in software, AI or data, or to have a system built for your
              business, write to:
            </p>
            <a
              href={`mailto:${profile.email}`}
              className="mt-3 block text-xl font-extrabold break-all underline sm:text-2xl md:break-normal decoration-band-line decoration-2 hover:text-accent md:text-4xl"
            >
              {profile.email}
            </a>
            <ul className="mt-6 flex flex-wrap gap-x-6 gap-y-2">
              <li>
                <a href={profile.linkedin} className="font-semibold underline hover:text-accent">
                  LinkedIn
                </a>
              </li>
              <li>
                <a href={profile.github} className="font-semibold underline hover:text-accent">
                  GitHub
                </a>
              </li>
            </ul>
          </section>
        </div>
      </main>
      <footer className="border-t border-rule">
        <div className="mx-auto flex max-w-6xl flex-wrap justify-between gap-2 px-5 py-4 text-sm text-mute md:px-8">
          <span>{profile.name}</span>
          <span>Updated {profile.updated}</span>
        </div>
      </footer>
    </>
  );
}
