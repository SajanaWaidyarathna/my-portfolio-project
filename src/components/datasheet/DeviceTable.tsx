"use client";

import { useEffect, useLayoutEffect, useRef, useSyncExternalStore } from "react";
import { stagger, useAnimate, useReducedMotion } from "motion/react";
import { projects, statusOf } from "@/data/projects";
import CaseStudyView from "./CaseStudyView";
import SectionHeading from "./SectionHeading";

const subscribe = (onChange: () => void) => {
  window.addEventListener("hashchange", onChange);
  return () => window.removeEventListener("hashchange", onChange);
};
const readHash = () => window.location.hash.slice(1);
const isPart = (value: string) => projects.some((project) => project.part === value);
let lastPart = "";
const readSelection = () => {
  const hash = readHash();
  if (isPart(hash)) lastPart = hash;
  return lastPart;
};
const serverSelection = () => "";
const slide = { type: "spring", duration: 0.32, bounce: 0 } as const;

const revealDetail = (focus: boolean) => {
  const detail = document.getElementById("detail");
  if (!detail) return;
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (detail.getBoundingClientRect().top > window.innerHeight * 0.6 || detail.getBoundingClientRect().bottom < 0) {
    detail.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "start" });
  }
  if (focus) {
    window.requestAnimationFrame(() =>
      document.getElementById("detail-title")?.focus({ preventScroll: true }),
    );
  }
};

function Description({ project }: { project: (typeof projects)[number] }) {
  const link = project.descriptionLink;
  const at = link ? project.description.indexOf(link.text) : -1;
  if (!link || at < 0) return project.description;
  return (
    <>
      {project.description.slice(0, at)}
      <a href={link.href} className="text-accent underline hover:decoration-2">
        {link.text}
      </a>
      {project.description.slice(at + link.text.length)}
    </>
  );
}

export default function DeviceTable() {
  const part = useSyncExternalStore(subscribe, readSelection, serverSelection);
  const selected =
    projects.find((project) => project.part === part) ??
    projects.find((project) => project.id === "haritha") ??
    projects[0];

  useEffect(() => {
    if (isPart(readHash())) revealDetail(false);
    let timer = 0;
    const onHash = () => {
      if (!isPart(readHash())) return;
      const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      window.clearTimeout(timer);
      timer = window.setTimeout(() => revealDetail(true), reduce ? 0 : 220);
    };
    window.addEventListener("hashchange", onHash);
    return () => {
      window.clearTimeout(timer);
      window.removeEventListener("hashchange", onHash);
    };
  }, []);

  const [tableScope, animate] = useAnimate<HTMLDivElement>();
  const tintRef = useRef<HTMLDivElement>(null);
  const placed = useRef(false);
  const selectedPart = useRef(selected.part);
  useEffect(() => {
    selectedPart.current = selected.part;
  }, [selected.part]);
  const reduce = useReducedMotion();

  useLayoutEffect(() => {
    const wrap = tableScope.current;
    const tint = tintRef.current;
    if (!wrap || !tint) return;
    const place = (instant: boolean) => {
      const row = wrap.querySelector<HTMLElement>(`tr[data-part="${selected.part}"]`);
      if (!row) return;
      animate(
        tint,
        instant && !placed.current
          ? { y: row.offsetTop, scaleY: row.offsetHeight / 100, opacity: 1 }
          : { y: row.offsetTop, scaleY: row.offsetHeight / 100 },
        instant || reduce ? { duration: 0 } : slide,
      );
    };
    place(!placed.current);
    placed.current = true;
    let first = true;
    const observer = new ResizeObserver(() => {
      if (first) {
        first = false;
        return;
      }
      place(true);
    });
    observer.observe(wrap);
    return () => observer.disconnect();
  }, [selected.part, reduce, animate, tableScope]);

  useEffect(() => {
    const wrap = tableScope.current;
    const tint = tintRef.current;
    if (!wrap || !tint || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (wrap.getBoundingClientRect().top < window.innerHeight) return;
    const rows = Array.from(wrap.querySelectorAll<HTMLElement>("tbody tr"));
    animate([...rows, tint], { opacity: 0 }, { duration: 0 });
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        observer.disconnect();
        const index = rows.findIndex((row) => row.dataset.part === selectedPart.current);
        animate(rows, { opacity: [0, 1] }, { duration: 0.36, ease: "easeOut", delay: stagger(0.045) });
        animate(tint, { opacity: [0, 1] }, { duration: 0.36, ease: "easeOut", delay: Math.max(index, 0) * 0.045 });
      },
      { threshold: 0.2 },
    );
    observer.observe(wrap);
    return () => {
      observer.disconnect();
      animate([...rows, tint], { opacity: 1 }, { duration: 0 });
    };
  }, [animate, tableScope]);

  const pulseOnReturn = () => {
    const tint = tintRef.current;
    if (!tint) return;
    let done = false;
    const pulse = () => {
      if (done) return;
      done = true;
      window.removeEventListener("scrollend", pulse);
      animate(tint, { opacity: [1, 0.25, 1] }, { duration: 0.7, ease: "easeInOut" });
    };
    if ("onscrollend" in document.documentElement) window.addEventListener("scrollend", pulse, { once: true });
    else window.setTimeout(pulse, 1200);
  };

  const choose = (part: string) => {
    if (readHash() === part) revealDetail(true);
    else window.location.assign(`#${part}`);
  };

  return (
    <>
      <section
        aria-labelledby="projects"
        className="mx-auto max-w-6xl animate-enter-fade px-5 [--d:1000ms] md:px-8"
      >
        <SectionHeading number={6} id="projects">
          Projects
        </SectionHeading>
        <p className="mb-3 text-sm text-mute">
          Nine projects. Pick one to read its case study below.
        </p>
        <div className="overflow-x-auto">
          <div ref={tableScope} className="relative w-fit min-w-full">
            <div
              ref={tintRef}
              aria-hidden="true"
              className="pointer-events-none absolute top-0 left-0 h-25 w-full origin-top bg-select opacity-0"
            />
            <table className="relative w-full border-collapse text-[0.9375rem]">
              <thead className="bg-band text-band-ink">
                <tr>
                  <th scope="col" className="px-2.5 py-2 text-left font-bold">Code</th>
                  <th scope="col" className="px-2.5 py-2 text-left font-bold">Project</th>
                  <th scope="col" className="hidden px-2.5 py-2 text-left font-bold md:table-cell">
                    Area
                  </th>
                  <th scope="col" className="hidden px-2.5 py-2 text-left font-bold lg:table-cell">
                    Stack
                  </th>
                  <th scope="col" className="px-2.5 py-2 text-left font-bold">Status</th>
                </tr>
              </thead>
              <tbody>
                {projects.map((project) => {
                  const active = project.id === selected.id;
                  return (
                    <tr
                      key={project.id}
                      data-part={project.part}
                      onClick={() => choose(project.part)}
                      className={`cursor-pointer border-b border-rule transition-colors duration-150 ${active ? "" : "hover:bg-select/60"}`}
                    >
                      <td className="px-2.5 py-2 align-top font-mono text-[0.8125rem] whitespace-nowrap">
                        {project.part}
                      </td>
                      <td className="px-2.5 py-2 align-top">
                        <button
                          type="button"
                          aria-current={active ? "true" : undefined}
                          aria-controls="detail"
                          onClick={(event) => {
                            event.stopPropagation();
                            choose(project.part);
                          }}
                          className="text-left font-semibold hover:underline"
                        >
                          {project.title}
                        </button>
                        <span className="block text-sm text-mute">{project.line}</span>
                      </td>
                      <td className="hidden px-2.5 py-2 align-top text-sm whitespace-nowrap md:table-cell">
                        {project.area}
                      </td>
                      <td className="hidden px-2.5 py-2 align-top text-sm lg:table-cell">
                        {project.stack.slice(0, 3).join(", ")}
                      </td>
                      <td className="px-2.5 py-2 align-top text-sm">{statusOf(project)}</td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      <section
        id="detail"
        aria-labelledby="detail-heading"
        className="mx-auto max-w-6xl scroll-mt-4 px-5 pt-10 md:px-8"
      >
        <SectionHeading number={7} id="detail-heading">
          Case study
        </SectionHeading>
        <article
          key={selected.id}
          className="animate-detail-in grid gap-8 border-[1.5px] border-accent p-5 md:grid-cols-[minmax(0,1fr)_16rem] md:p-7"
        >
          <div>
            <h3
              id="detail-title"
              tabIndex={-1}
              className="text-2xl font-extrabold tracking-tight focus:outline-none"
            >
              <span className="mr-2 font-mono text-base font-semibold text-mute">
                {selected.part}
              </span>
              {selected.title}
            </h3>
            <p className="mt-2 mb-6 max-w-prose text-lg font-semibold">{selected.line}</p>
            <p className="mb-6 max-w-prose">
              <Description project={selected} />
            </p>
            <CaseStudyView study={selected.caseStudy} />
            <p className="mt-8">
              <a
                href="#projects"
                onClick={pulseOnReturn}
                className="inline-block py-2 text-sm font-semibold text-accent underline"
              >
                Back to projects
              </a>
            </p>
          </div>
          <aside className="order-first grid content-start gap-5 border-b border-rule pb-5 sm:grid-cols-3 md:order-none md:grid-cols-1 md:gap-6 md:border-b-0 md:border-l md:pb-0 md:pl-6">
            <div>
              <h4 className="mb-2 font-bold">Area</h4>
              <p>{selected.area}</p>
            </div>
            <div>
              <h4 className="mb-2 font-bold">Stack</h4>
              <ul className="flex flex-wrap gap-x-3 gap-y-1 text-sm md:block md:space-y-1">
                {selected.stack.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
            <div>
              <h4 className="mb-2 font-bold">Links</h4>
              {selected.links.length > 0 ? (
                <ul className="space-y-1">
                  {selected.links.map((link) => (
                    <li key={link.href}>
                      <a href={link.href} className="font-semibold text-accent underline">
                        {link.label}
                      </a>
                    </li>
                  ))}
                </ul>
              ) : (
                <p className="text-sm text-mute">No public link yet.</p>
              )}
            </div>
          </aside>
        </article>
      </section>
    </>
  );
}
