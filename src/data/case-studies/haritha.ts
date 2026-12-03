import type { CaseStudy } from "../types";

export const haritha: CaseStudy = {
  sections: [
    {
      heading: "Overview",
      body: [
        "A real-time order tracking application, built for a working rice mill.",
        "Haritha brings the mill's core operations into one connected system. Administrators work in their own workspace, and customers get access to their orders. The interface is responsive and uses Sinhala labels to make everyday work easier for non-technical users. It is a full-stack Next.js application with MongoDB-backed data and dedicated API routes.",
      ],
    },
    {
      heading: "Features",
      list: [
        "Accounts: separate administrator and customer access, secure authentication, customer registration, account activation controls and password management.",
        "Paddy orders: record incoming orders with customer details, received weights, paddy types, special instructions and manual order priorities.",
        "Processing plans: create daily plans, set workload targets and select priority orders.",
        "Rice collections: record final rice weights and each handover, support partial collections, keep collection history, and track remaining quantities and order closure details.",
        "Expenses: manage gas, labor, grinding and other expenses using configurable rates and order-related weight calculations.",
        "Reports: review orders, collections and expenses with date filters, search, summaries and Excel exports.",
        "Push notifications: Firebase Cloud Messaging sends customer order updates, collection-related notifications and delayed-order alerts.",
        "Sinhala-first interface: mobile-friendly screens with Sinhala labels for day-to-day mill operations.",
      ],
    },
    {
      heading: "Order lifecycle",
      body: [
        "Each order moves from paddy intake through the mill's processing stages to the final rice handover. The stages are: Received, Heating, Drying, Ready for Collection, then Partially / Fully Collected.",
        "Administrators update the processing status, record the final rice weight, and manage complete or partial collections. A history of every handover is kept.",
      ],
    },
    {
      heading: "Technical implementation",
      table: {
        head: ["Area", "Implementation"],
        rows: [
          [
            "Application",
            "Next.js App Router, React, TypeScript and Tailwind CSS, with Next.js API routes handling operations and business logic",
          ],
          [
            "Database",
            "MongoDB with Mongoose models for users, orders, collections, expenses, processing plans and related records",
          ],
          [
            "Auth",
            "JWT authentication with cookie-backed sessions and role-aware access for administrators and customers",
          ],
          [
            "Notifications",
            "Firebase Cloud Messaging for web push notifications and order-related alerts",
          ],
          [
            "Reporting",
            "Operational dashboards, filtered reports, collection and expense summaries, and Excel spreadsheet exports",
          ],
          ["Deployment", "Vercel, with a cloud-hosted MongoDB database"],
        ],
      },
    },
  ],
};
