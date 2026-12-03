import type { CaseStudy } from "../types";

export const fmcgPlatform: CaseStudy = {
  sections: [
    {
      heading: "Overview",
      body: [
        "An FMCG data engineering and analytics platform on Databricks that integrates parent and child company data across customers, products, pricing, and orders. It is built with PySpark and Delta Lake.",
        "A Bronze, Silver and Gold architecture handles ingestion, cleansing, validation, transformation, and analytical modeling. The curated data feeds Databricks AI/BI dashboards.",
        "The project lives in a Databricks workspace and is not in a public GitHub repository, so there is no source link.",
      ],
    },
    {
      heading: "Medallion architecture",
      list: [
        "Bronze (source integration): parent and child company data for customers, products, pricing, and orders, as the base for downstream processing.",
        "Silver (validated data): distributed PySpark ETL/ELT pipelines standardize and validate records. Invalid records go to quarantine instead of slipping into trusted datasets.",
        "Gold (analytics-ready data): curated data organized into fact and dimension models for reporting, analysis, and dashboards.",
      ],
    },
    {
      heading: "Incremental loads with Delta Lake",
      body: [
        "Delta Lake MERGE applies incremental changes to the Gold fact table, so new data joins the existing table without rebuilding the full dataset each cycle.",
      ],
      table: {
        head: ["Gold fact table", "Records"],
        rows: [
          ["Initial Gold fact table", "96,615"],
          ["After incremental processing", "101,100"],
          ["Added", "4,485"],
        ],
      },
    },
    {
      heading: "Dimensional models and dashboards",
      body: [
        "Databricks AI/BI dashboards built on the fact and dimension models cover four areas:",
      ],
      list: [
        "Sales: performance across the integrated business data.",
        "Product: product performance and trends.",
        "Customer: customer activity and behavior.",
        "Market: business-facing views for market-level analysis.",
      ],
    },
    {
      heading: "Stack",
      list: [
        "Data engineering: Databricks, PySpark, Delta Lake, Python, and SQL for distributed processing, transformations, and incremental data management.",
        "Analytics and reporting: fact and dimension modeling with Databricks AI/BI dashboards.",
      ],
    },
  ],
};
