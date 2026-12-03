import type { CaseStudy } from "../types";

export const fleetManager: CaseStudy = {
  sections: [
    {
      heading: "Overview",
      body: [
        "Fleet Manager is a full-stack platform for a transport and travel service. It handles vehicle dispatch, driver scheduling, maintenance, trip logs and operational expenses in one dashboard. Administrators see every vehicle's status live, which makes scheduling easier and keeps maintenance and costs on record.",
      ],
    },
    {
      heading: "Problem and approach",
      body: [
        "Many transport businesses run on spreadsheets, whiteboards or paper. The result is double-booked vehicles, unavailable drivers assigned to jobs, missed preventive maintenance and disorganized expenses.",
        "I developed a single system that enforces strict scheduling rules, centralizes vehicle and driver data, and automates operational workflows.",
      ],
    },
    {
      heading: "Features",
      list: [
        "Vehicle profiles with current status, mileage and scheduled maintenance windows.",
        "Hire scheduling: admins assign drivers and vehicles to hires, and overlaps are blocked.",
        "Expense logging of trip costs (fuel, tolls, repairs) to show each hire's real profitability.",
        "A dashboard showing fleet availability, active trips and pending maintenance.",
      ],
    },
    {
      heading: "How it's built",
      table: {
        head: ["Layer", "Role"],
        rows: [
          ["Frontend", "Responsive React and Next.js admin dashboard, built for quick data entry and live metrics."],
          ["Backend", "Node.js handles business logic, the REST API and secure scheduling validation."],
          ["Database", "MongoDB NoSQL documents hold varied vehicle specs, changing hire records and unstructured expense logs."],
        ],
      },
    },
    {
      heading: "What was hard",
      list: [
        "Double-booking: no driver or vehicle could be booked for overlapping date and time ranges. The Node.js backend runs strict date-range queries and rejects conflicting hires before they reach the database.",
        "Varied vehicles: a fleet mixes assets such as hybrid cars and diesel vans, each with different specs and maintenance needs. MongoDB's schemaless design stores these attributes without rigid migrations.",
      ],
    },
  ],
};
