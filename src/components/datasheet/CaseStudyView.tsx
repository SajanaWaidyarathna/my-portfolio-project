import type { CaseStudy } from "@/data/types";

export default function CaseStudyView({ study }: { study: CaseStudy }) {
  return (
    <div className="grid gap-6">
      {study.sections.map((section) => (
        <section key={section.heading}>
          <h4 className="mb-2 text-base font-bold">{section.heading}</h4>
          {section.body?.map((paragraph) => (
            <p key={paragraph} className="mb-3 max-w-prose last:mb-0">
              {paragraph}
            </p>
          ))}
          {section.list && (
            <ul className="max-w-prose list-outside list-disc space-y-1.5 pl-5">
              {section.list.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          )}
          {section.table && (
            <div className="mt-2 overflow-x-auto">
              <table className="w-full border-collapse text-sm">
                <thead>
                  <tr>
                    {section.table.head.map((cell) => (
                      <th
                        key={cell}
                        scope="col"
                        className="border-b-[1.5px] border-ink px-2 py-1.5 text-left font-bold"
                      >
                        {cell}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {section.table.rows.map((row, r) => (
                    <tr key={r}>
                      {row.map((cell, c) => (
                        <td key={c} className="border-b border-rule px-2 py-1.5 align-top tabular-nums">
                          {cell}
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </section>
      ))}
    </div>
  );
}
