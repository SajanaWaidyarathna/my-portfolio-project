import React from "react";

export const projects = [
  {
    title: "CuraRAG",
    subtitle: "Evidence-Aware Medical RAG System for Hallucination Reduction",
    description:
      "A research-driven Retrieval-Augmented Generation architecture designed to improve reliability of medical question answering through evidence validation and adaptive generation control.",
    image: "/projects/curarag.png",
    technologies: [
      "Python",
      "FAISS",
      "Sentence Transformers",
      "LLMs",
      "RAG",
      "Prompt Engineering",
      "Semantic Scholar API",
      "MIRIAD Dataset"
    ],
    github: "https://github.com/Senash0813/MediRAG.git",
    live: "https://github.com/Senash0813/MediRAG.git",
    content: (
      <>
        {/* Research Note Callout */}
        <div className="rounded-xl border border-red-500/30 bg-red-500/10 p-6 mb-10 mt-8 first:mt-0 shadow-[0_0_30px_rgba(239,68,68,0.05)]">
          <div className="flex items-start gap-4">
            <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-red-500/20 text-red-400">
              <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"/><path d="M12 16v-4"/><path d="M12 8h.01"/></svg>
            </span>
            <div>
              <h4 className="text-lg font-bold text-white mb-1">Final Year Research Project</h4>
              <p className="text-gray-300 text-sm leading-relaxed">
                CuraRAG is a highly complex, multi-stage AI architecture. Unlike standard applications, this is a deep-dive research project designed to tackle one of the hardest problems in modern AI: <strong>LLM Hallucinations in the medical domain</strong>.
              </p>
            </div>
          </div>
        </div>

        <h3 className="text-2xl font-bold text-white border-b border-white/10 pb-4 mb-6 mt-8">Project Overview</h3>
        <p className="text-gray-300 leading-relaxed mb-6">
          CuraRAG is a research-oriented medical question answering system that addresses hallucination in Large Language Models (LLMs). While traditional RAG systems improve factual accuracy by providing external knowledge, they often rely on simple retrieval methods and static prompting. This creates dangerous problems when retrieved evidence is incomplete, unreliable, or outside the model's knowledge domain.
        </p>
        <p className="text-gray-300 leading-relaxed mb-8">
          Operating over a domain-specific medical corpus containing more than <strong>6 million medical records</strong>, CuraRAG introduces a multi-stage architecture that shifts the focus from retrieval-only improvement toward <em>evidence-aware generation control</em>. It dynamically restricts LLM behavior based on the quality and reliability of the retrieved evidence.
        </p>

        <h3 className="text-2xl font-bold text-white border-b border-white/10 pb-4 mb-6 mt-8">The Problem: Standard RAG is Not Enough</h3>
        <p className="text-gray-300 leading-relaxed mb-4">
          In medical domains, incorrect information can be fatal. Traditional RAG attempts to solve LLM hallucination by simply retrieving documents and passing them to the model. It operates on a dangerous assumption: <em>"If we retrieve documents, the answer will be reliable."</em>
        </p>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
          <div className="rounded-lg bg-white/5 p-5 border border-white/10">
            <h5 className="text-red-300 font-bold mb-2">1. Poor Evidence Quality</h5>
            <p className="text-xs text-gray-400">Retrieved documents may be irrelevant, outdated, or from low-authority sources.</p>
          </div>
          <div className="rounded-lg bg-white/5 p-5 border border-white/10">
            <h5 className="text-red-300 font-bold mb-2">2. Static Prompting</h5>
            <p className="text-xs text-gray-400">Traditional systems use the same instruction ("Answer using the provided context") even when evidence is weak.</p>
          </div>
          <div className="rounded-lg bg-white/5 p-5 border border-white/10">
            <h5 className="text-red-300 font-bold mb-2">3. Lack of Transparency</h5>
            <p className="text-xs text-gray-400">Many AI systems cannot explain which source supports an answer or how reliable the evidence was.</p>
          </div>
        </div>

        <h3 className="text-2xl font-bold text-white border-b border-white/10 pb-4 mb-6 mt-8">System Architecture</h3>
        <div className="mb-8 overflow-x-auto rounded-xl border border-white/10 bg-[#050505] p-6 shadow-inner">
          <pre className="text-xs text-red-100/70 font-mono leading-relaxed tracking-wider">
{`                    User Medical Question
                              |
                    Semantic Scope Gate
                              |
              --------------------------------
              |
       Domain Validation
              |
        Medical Query
              |
        FAISS Retrieval
              |
       Retrieved Documents
              |
     Two-Phase Evidence Validation
              |
      -----------------------------
      |                           |
Answerability Check       Authority Check
      |                           |
      -----------------------------
                    |
          Evidence Verification Score
                    |
          Instructor LLM Controller
                    |
          Dynamic Prompt Generation
                    |
             Answer Generation LLM
                    |
       Grounded Medical Response
                    |
        Claim-Level Traceability`}
          </pre>
        </div>

        <h3 className="text-2xl font-bold text-white border-b border-white/10 pb-4 mb-6 mt-8">Core Innovations</h3>
        
        <div className="space-y-8 mb-10">
          <div>
            <h4 className="text-lg font-bold text-white mb-2 text-red-200">1. Semantic Scope Gate</h4>
            <p className="text-gray-300 text-sm leading-relaxed mb-2">
              Medical systems should not answer questions outside their intended domain. CuraRAG creates domain boundaries using embeddings to convert the query into a vector, compare it against medical domain representations, and safely reject non-medical queries before processing begins.
            </p>
          </div>

          <div>
            <h4 className="text-lg font-bold text-white mb-2 text-red-200">2. Two-Phase Evidence Validation Engine</h4>
            <p className="text-gray-300 text-sm leading-relaxed mb-3">
              Unlike normal RAG (Retrieve → Generate), CuraRAG intercepts the pipeline (Retrieve → <strong>Validate</strong> → Generate).
            </p>
            <ul className="list-disc pl-5 space-y-2 text-sm text-gray-400">
              <li><strong className="text-gray-200">Phase 1 (Answerability Analysis):</strong> Determines if a document can actually answer the question using the formula: <code className="bg-black/40 px-2 py-0.5 rounded text-red-300">Score = 0.7 × Passage Sim + 0.3 × Title Sim</code></li>
              <li><strong className="text-gray-200">Phase 2 (Source Authority):</strong> Checks Semantic Scholar metadata for publication year, citation count, and study quality to ensure reliability.</li>
            </ul>
          </div>

          <div>
            <h4 className="text-lg font-bold text-white mb-2 text-red-200">3. Adaptive Generation Control</h4>
            <p className="text-gray-300 text-sm leading-relaxed mb-4">
              This is the biggest departure from standard RAG. Instead of static prompts, the <em>Evidence Quality</em> determines the <em>Generation Strategy</em>. If evidence is weak, the Instructor LLM forces a limited response and a medical disclaimer.
            </p>
            <div className="bg-black/50 border border-white/10 rounded-lg p-4 font-mono text-xs text-green-300/80 overflow-x-auto">
{`// Example Policy generated by the Instructor LLM
{
  "answer_mode": "evidence_based",
  "constraints": [
    "include limitations",
    "avoid assumptions"
  ],
  "allowed_documents": [
    "DOC_101",
    "DOC_205"
  ]
}`}
            </div>
          </div>

          <div>
            <h4 className="text-lg font-bold text-white mb-2 text-red-200">4. Claim-Level Traceability</h4>
            <p className="text-gray-300 text-sm leading-relaxed">
              Every generated claim is deterministically linked back to supporting documents (e.g., <em>"Patients with condition X may benefit from treatment Y. [DOC_152]"</em>), vastly improving transparency, auditability, and trust.
            </p>
          </div>
        </div>

        <h3 className="text-2xl font-bold text-white border-b border-white/10 pb-4 mb-6 mt-12">Evaluation Strategy & Results</h3>
        <p className="text-gray-300 leading-relaxed mb-6">
          A true research project requires rigorous evaluation. I conducted extensive Ablation Studies (testing the full pipeline vs. Static Prompting vs. No Validation) to mathematically prove the architecture's effectiveness.
        </p>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
          <div className="bg-white/5 border border-white/10 rounded-xl p-4 text-center">
            <p className="text-xs text-gray-400 uppercase tracking-wider mb-1">Hit Rate</p>
            <p className="text-2xl font-black text-white">0.85</p>
            <p className="text-[10px] text-green-400 mt-1">Up from 0.75</p>
          </div>
          <div className="bg-white/5 border border-white/10 rounded-xl p-4 text-center">
            <p className="text-xs text-gray-400 uppercase tracking-wider mb-1">Faithfulness</p>
            <p className="text-2xl font-black text-white">9.10<span className="text-sm text-gray-500">/10</span></p>
          </div>
          <div className="bg-white/5 border border-white/10 rounded-xl p-4 text-center">
            <p className="text-xs text-gray-400 uppercase tracking-wider mb-1">Groundedness</p>
            <p className="text-2xl font-black text-white">8.30<span className="text-sm text-gray-500">/10</span></p>
          </div>
          <div className="bg-white/5 border border-white/10 rounded-xl p-4 text-center">
            <p className="text-xs text-gray-400 uppercase tracking-wider mb-1">Coverage</p>
            <p className="text-2xl font-black text-white">8.00<span className="text-sm text-gray-500">/10</span></p>
          </div>
        </div>

        <h3 className="text-2xl font-bold text-white border-b border-white/10 pb-4 mb-6 mt-8">Engineering Challenges</h3>
        <div className="space-y-6 mb-12">
          <div className="rounded-xl border border-white/5 bg-black/20 p-6">
            <h4 className="text-lg font-bold text-white mb-3 flex items-center gap-3">
              <span className="flex h-6 w-6 items-center justify-center rounded-full bg-red-500/20 text-red-400 text-xs">1</span>
              Measuring Evidence Quality
            </h4>
            <p className="text-gray-300 mb-2"><strong className="text-white">Problem:</strong> Semantic similarity alone does not guarantee trustworthy information in medicine.</p>
            <p className="text-gray-400"><strong className="text-red-300">Solution:</strong> Built a multi-dimensional scoring algorithm combining relevance, authority, recency, and evidence strength.</p>
          </div>

          <div className="rounded-xl border border-white/5 bg-black/20 p-6">
            <h4 className="text-lg font-bold text-white mb-3 flex items-center gap-3">
              <span className="flex h-6 w-6 items-center justify-center rounded-full bg-red-500/20 text-red-400 text-xs">2</span>
              Controlling LLM Behaviour
            </h4>
            <p className="text-gray-300 mb-2"><strong className="text-white">Problem:</strong> One static prompt cannot safely handle the vast spectrum of edge cases and varying evidence qualities.</p>
            <p className="text-gray-400"><strong className="text-red-300">Solution:</strong> Created a dual-LLM architecture where an "Instructor LLM" governs and restricts the output of the "Answer Generation LLM" based dynamically on real-time validation scores.</p>
          </div>
        </div>
      </>
    )
  },

  {
    title: "AWS E-Commerce Customer Analytics & Segmentation",
    subtitle: "End-to-End AWS Data Engineering Pipeline & Serverless ML Deployment",
    description:
      "An end-to-end cloud data engineering and machine learning project that transforms raw e-commerce transactions into customer-level features, segments customers with K-Means, and exposes the trained model through a serverless prediction API on AWS.",
    image: "/projects/aws.png",
    technologies: [
      "AWS S3",
      "AWS Glue",
      "Amazon Athena",
      "PySpark",
      "Python",
      "SQL",
      "Scikit-learn",
      "K-Means",
      "Docker",
      "AWS Lambda",
      "Amazon ECR",
      "API Gateway"
    ],
    github: "https://github.com/SajanaWaidyarathna/ecommerce-analytics-project",
    live: null,
    content: (
      <>
        <div className="mb-10 mt-8 rounded-xl border border-orange-500/30 bg-orange-500/10 p-6 shadow-[0_0_30px_rgba(249,115,22,0.05)] first:mt-0">
          <div className="flex items-start gap-4">
            <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-orange-500/20 text-orange-300">
              <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M12 8v4l3 3" />
                <circle cx="12" cy="12" r="10" />
              </svg>
            </span>
            <div>
              <h4 className="mb-1 text-lg font-bold text-white">Cloud Data Engineering & Machine Learning Project</h4>
              <p className="text-sm leading-relaxed text-gray-300">
                The AWS infrastructure and serverless API were implemented as part of the project. The deployed AWS resources were later removed to avoid ongoing credit consumption, so a live API is not currently available.
              </p>
            </div>
          </div>
        </div>

        <h3 className="mb-6 mt-8 border-b border-white/10 pb-4 text-2xl font-bold text-white first:mt-0">Project Overview</h3>
        <p className="mb-6 leading-relaxed text-gray-300">
          This project builds an end-to-end analytics workflow for e-commerce transaction data. It combines cloud-based data engineering with customer analytics and machine learning: raw transactions are ingested and transformed through a structured data lake, customer-level features are created for analysis, and K-Means clustering is used to identify customer segments.
        </p>
        <p className="mb-8 leading-relaxed text-gray-300">
          The trained segmentation model is packaged for inference in a Docker container and deployed through Amazon ECR, AWS Lambda, and API Gateway to provide a serverless prediction endpoint.
        </p>

        <h3 className="mb-6 mt-8 border-b border-white/10 pb-4 text-2xl font-bold text-white">Data Lake Architecture: Bronze, Silver & Gold</h3>
        <p className="mb-6 leading-relaxed text-gray-300">
          The data pipeline follows a Medallion Architecture, separating raw source data from cleaned transaction data and analytical customer features.
        </p>
        <div className="my-8 grid grid-cols-1 gap-4 md:grid-cols-3">
          <div className="rounded-xl border border-amber-500/20 bg-amber-500/5 p-5">
            <h4 className="mb-2 font-bold text-amber-200">Bronze — Raw Data</h4>
            <p className="text-sm leading-relaxed text-gray-400">
              Original e-commerce transaction data is stored in Amazon S3, preserving the raw source before transformation.
            </p>
          </div>
          <div className="rounded-xl border border-slate-400/20 bg-white/5 p-5">
            <h4 className="mb-2 font-bold text-slate-200">Silver — Clean Transactions</h4>
            <p className="text-sm leading-relaxed text-gray-400">
              AWS Glue and PySpark clean and standardize the transactions, handle missing customer IDs, identify cancelled transactions, calculate revenue, and write the transformed data as Parquet files to <code className="text-red-200">silver/transactions/</code>.
            </p>
          </div>
          <div className="rounded-xl border border-yellow-500/20 bg-yellow-500/5 p-5">
            <h4 className="mb-2 font-bold text-yellow-200">Gold — Customer Features</h4>
            <p className="text-sm leading-relaxed text-gray-400">
              A second Glue transformation aggregates transaction history into customer-level analytical features and stores the output in <code className="text-red-200">gold/customer_features/</code>.
            </p>
          </div>
        </div>

        <h3 className="mb-6 mt-8 border-b border-white/10 pb-4 text-2xl font-bold text-white">Pipeline Workflow</h3>
        <div className="mb-8 overflow-x-auto rounded-xl border border-white/10 bg-[#050505] p-6 shadow-inner">
          <pre className="font-mono text-xs leading-relaxed tracking-wide text-orange-100/80">
{`E-Commerce Transaction Data
          |
          v
   Amazon S3 — Bronze
      Raw Data
          |
          v
     AWS Glue ETL
  Cleaning & Transformation
          |
          v
   Amazon S3 — Silver
  Clean Transaction Data
          |
          v
     AWS Glue ETL
 Customer Feature Engineering
          |
          v
    Amazon S3 — Gold
  Customer-Level Features
          |
          +---------> Amazon Athena / SQL
          |
          v
     K-Means Clustering
          |
          +---------> PCA Visualization
          |
          +---------> Silhouette Analysis
          |
          v
    Serialized Model Artifacts
          |
          v
       Docker Image
          |
          v
       Amazon ECR
          |
          v
       AWS Lambda
          |
          v
       API Gateway
          |
          v
       POST /predict`}
          </pre>
        </div>

        <h3 className="mb-6 mt-8 border-b border-white/10 pb-4 text-2xl font-bold text-white">Customer Feature Engineering</h3>
        <p className="mb-4 leading-relaxed text-gray-300">
          The Gold layer converts transaction-level records into a customer-level dataset suitable for segmentation. The engineered features include:
        </p>
        <div className="mb-8 grid grid-cols-1 gap-3 sm:grid-cols-2">
          {[
            ["Recency", "recency_days — days since the customer's most recent transaction"],
            ["Frequency", "frequency — customer transaction frequency"],
            ["Monetary Value", "monetary_value — total customer spending"],
            ["Average Order Value", "average_order_value — average value per order"],
            ["Purchase Volume", "total_items — total items purchased"],
            ["Product Diversity", "unique_products — number of distinct products purchased"],
            ["Cancelled Transactions", "cancelled_transactions — count of cancelled transactions"],
            ["Return Rate", "return_rate — customer return rate"],
            ["Geography", "country — customer's country"]
          ].map(([name, detail]) => (
            <div key={name} className="rounded-lg border border-white/10 bg-white/5 p-4">
              <h4 className="mb-1 font-semibold text-white">{name}</h4>
              <p className="text-sm leading-relaxed text-gray-400">{detail}</p>
            </div>
          ))}
        </div>
        <p className="mb-8 leading-relaxed text-gray-300">
          Amazon Athena is used to query the transformed datasets with SQL, making the curated customer data accessible for analytical exploration and downstream machine learning.
        </p>

        <h3 className="mb-6 mt-8 border-b border-white/10 pb-4 text-2xl font-bold text-white">Machine Learning: Customer Segmentation</h3>
        <p className="mb-6 leading-relaxed text-gray-300">
          Scikit-learn is used to prepare customer features and apply K-Means clustering. StandardScaler is included in the feature preparation workflow, while PCA provides a lower-dimensional view of the customer segments. Silhouette Analysis is used to evaluate the clustering structure.
        </p>
        <div className="mb-8 grid grid-cols-1 gap-4 md:grid-cols-3">
          <div className="rounded-xl border border-white/10 bg-white/5 p-5">
            <h4 className="mb-2 font-bold text-white">K-Means</h4>
            <p className="text-sm leading-relaxed text-gray-400">Groups customers according to similarities in their engineered behavioural features.</p>
          </div>
          <div className="rounded-xl border border-white/10 bg-white/5 p-5">
            <h4 className="mb-2 font-bold text-white">PCA</h4>
            <p className="text-sm leading-relaxed text-gray-400">Projects customer feature data into a lower-dimensional space for cluster visualization.</p>
          </div>
          <div className="rounded-xl border border-white/10 bg-white/5 p-5">
            <h4 className="mb-2 font-bold text-white">Silhouette Analysis</h4>
            <p className="text-sm leading-relaxed text-gray-400">Assesses how well customer observations fit within their assigned clusters compared with other clusters.</p>
          </div>
        </div>
        <p className="mb-8 leading-relaxed text-gray-300">
          The trained model and supporting artifacts are serialized with Joblib and stored in Amazon S3 for use by the inference application.
        </p>

        <h3 className="mb-6 mt-8 border-b border-white/10 pb-4 text-2xl font-bold text-white">Serverless Model Deployment</h3>
        <p className="mb-6 leading-relaxed text-gray-300">
          To make the segmentation model accessible beyond the training environment, the inference application is containerized with Docker. The container image is published to Amazon Elastic Container Registry (ECR), configured for execution with AWS Lambda, and exposed through Amazon API Gateway as a <code className="text-red-200">POST /predict</code> endpoint.
        </p>
        <ul className="mb-8 list-disc space-y-3 pl-6 text-gray-300 marker:text-red-400">
          <li><strong className="text-white">Docker:</strong> Packages the inference application and its dependencies into a consistent container image.</li>
          <li><strong className="text-white">Amazon ECR:</strong> Stores the container image used by the serverless inference function.</li>
          <li><strong className="text-white">AWS Lambda:</strong> Runs the model inference application without managing a dedicated server.</li>
          <li><strong className="text-white">API Gateway:</strong> Provides an HTTP interface for sending customer feature data to the prediction endpoint.</li>
          <li><strong className="text-white">IAM & CloudWatch:</strong> Support AWS permissions and operational logging/monitoring.</li>
        </ul>

        <h3 className="mb-6 mt-8 border-b border-white/10 pb-4 text-2xl font-bold text-white">Key Engineering Work</h3>
        <div className="mb-12 space-y-5">
          <div className="rounded-xl border border-white/5 bg-black/20 p-6">
            <h4 className="mb-2 font-bold text-white">Building a Layered Data Lake</h4>
            <p className="text-sm leading-relaxed text-gray-400">
              Structured the workflow into Bronze, Silver, and Gold layers so raw records, cleaned transactions, and customer-level analytical features remain separated and reusable.
            </p>
          </div>
          <div className="rounded-xl border border-white/5 bg-black/20 p-6">
            <h4 className="mb-2 font-bold text-white">Transforming Transactions into Customer Behaviour</h4>
            <p className="text-sm leading-relaxed text-gray-400">
              Designed customer-level aggregations that turn transaction history into recency, frequency, monetary, product, cancellation, and return-related features for segmentation.
            </p>
          </div>
          <div className="rounded-xl border border-white/5 bg-black/20 p-6">
            <h4 className="mb-2 font-bold text-white">Taking ML Beyond the Notebook</h4>
            <p className="text-sm leading-relaxed text-gray-400">
              Packaged the trained model in a Docker-based inference service and connected the container deployment to AWS Lambda and API Gateway.
            </p>
          </div>
        </div>

        <div className="mb-8 rounded-xl border border-white/10 bg-white/5 p-6">
          <h4 className="mb-2 font-bold text-white">Deployment Availability</h4>
          <p className="text-sm leading-relaxed text-gray-400">
            The project includes an AWS serverless deployment implementation, but the AWS resources have since been decommissioned to avoid continued credit usage. The API is therefore not currently online. The source code and implementation details remain available in the GitHub repository.
          </p>
        </div>
      </>
    )
  }, 

  
  {
    title: "FMCG Data Engineering & Analytics Platform",
    subtitle: "Enterprise Data Integration, Incremental Processing & Business Intelligence",
    description:
      "A Databricks-based data engineering and analytics platform integrating parent and child company data across customers, products, pricing, and orders. Built with PySpark and Delta Lake, the platform delivers validated Bronze-Silver-Gold data pipelines, incremental fact-table processing, dimensional models, and business intelligence dashboards.",
    image: "/projects/databricks.png",
    technologies: [
      "Databricks",
      "PySpark",
      "Delta Lake",
      "SQL",
      "Python",
      "Databricks AI/BI",
      "ETL / ELT",
      "Medallion Architecture",
      "Data Modelling"
    ],
    github: null,
    live: null,
    content: (
      <>
        <div className="mb-10 mt-8 rounded-xl border border-red-500/30 bg-red-500/10 p-6 shadow-[0_0_30px_rgba(239,68,68,0.05)] first:mt-0">
          <div className="flex items-start gap-4">
            <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-red-500/20 text-red-300">
              <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M12 8v4l3 3" />
                <circle cx="12" cy="12" r="10" />
              </svg>
            </span>
            <div>
              <h4 className="mb-1 text-lg font-bold text-white">Databricks Project</h4>
              <p className="text-sm leading-relaxed text-gray-300">
                The project is maintained in a Databricks workspace and is not currently published in a public GitHub repository. The portfolio entry describes the implemented data engineering and analytics work without presenting a non-existent public source-code link.
              </p>
            </div>
          </div>
        </div>

        <h3 className="mb-6 mt-8 border-b border-white/10 pb-4 text-2xl font-bold text-white first:mt-0">Project Overview</h3>
        <p className="mb-6 leading-relaxed text-gray-300">
          This project implements an FMCG data engineering and analytics platform designed to integrate data from parent and child companies. It brings together key business domains—including customers, products, pricing, and orders—within a structured data platform built on Databricks.
        </p>
        <p className="mb-8 leading-relaxed text-gray-300">
          The platform uses a Bronze-Silver-Gold architecture to organize ingestion, cleansing, validation, transformation, and analytical modelling. Curated data is then used to support sales, product, customer, and market analysis through Databricks AI/BI dashboards.
        </p>

        <h3 className="mb-6 mt-8 border-b border-white/10 pb-4 text-2xl font-bold text-white">Medallion Data Architecture</h3>
        <div className="my-8 grid grid-cols-1 gap-4 md:grid-cols-3">
          <div className="rounded-xl border border-amber-500/20 bg-amber-500/5 p-5">
            <h4 className="mb-2 font-bold text-amber-200">Bronze — Source Integration</h4>
            <p className="text-sm leading-relaxed text-gray-400">
              Organizes source data from parent and child companies, including customer, product, pricing, and order information, as the foundation for downstream processing.
            </p>
          </div>
          <div className="rounded-xl border border-slate-400/20 bg-white/5 p-5">
            <h4 className="mb-2 font-bold text-slate-200">Silver — Validated Data</h4>
            <p className="text-sm leading-relaxed text-gray-400">
              PySpark ETL/ELT pipelines standardize and validate records. Invalid records are routed through quarantine workflows rather than being silently included in curated datasets.
            </p>
          </div>
          <div className="rounded-xl border border-yellow-500/20 bg-yellow-500/5 p-5">
            <h4 className="mb-2 font-bold text-yellow-200">Gold — Analytics-Ready Data</h4>
            <p className="text-sm leading-relaxed text-gray-400">
              Curated business data is organized into fact and dimension models to support reporting, business analysis, and Databricks AI/BI dashboards.
            </p>
          </div>
        </div>

        <h3 className="mb-6 mt-8 border-b border-white/10 pb-4 text-2xl font-bold text-white">Data Engineering & Processing</h3>
        <ul className="mb-8 list-disc space-y-3 pl-6 text-gray-300 marker:text-red-400">
          <li><strong className="text-white">Cross-Company Data Integration:</strong> Integrated parent and child company datasets across customers, products, pricing, and orders.</li>
          <li><strong className="text-white">PySpark ETL/ELT Pipelines:</strong> Developed distributed data transformations for standardization, validation, and preparation of downstream datasets.</li>
          <li><strong className="text-white">Data Quality & Quarantine:</strong> Implemented validation workflows to identify invalid records and separate them for quarantine instead of allowing them into trusted analytical outputs.</li>
          <li><strong className="text-white">Incremental Processing:</strong> Used Delta Lake MERGE operations to apply incremental changes to the Gold fact table.</li>
        </ul>

        <h3 className="mb-6 mt-8 border-b border-white/10 pb-4 text-2xl font-bold text-white">Incremental Processing with Delta Lake</h3>
        <p className="mb-6 leading-relaxed text-gray-300">
          Delta Lake MERGE was used to support incremental updates to the Gold fact table. This allowed newly processed data to be incorporated into the existing analytical table rather than rebuilding the full dataset for each processing cycle.
        </p>
        <div className="mb-8 grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div className="rounded-xl border border-white/10 bg-white/5 p-6">
            <p className="mb-2 text-sm font-semibold tracking-wide text-gray-400">INITIAL GOLD FACT TABLE</p>
            <p className="text-3xl font-black text-white">96,615</p>
            <p className="mt-2 text-sm text-gray-500">Records</p>
          </div>
          <div className="rounded-xl border border-emerald-500/20 bg-emerald-500/5 p-6">
            <p className="mb-2 text-sm font-semibold tracking-wide text-emerald-200/70">AFTER INCREMENTAL PROCESSING</p>
            <p className="text-3xl font-black text-emerald-200">101,100</p>
            <p className="mt-2 text-sm text-gray-400">Records</p>
          </div>
        </div>
        <p className="mb-8 leading-relaxed text-gray-300">
          The Gold fact table grew by <strong className="text-white">4,485 records</strong>, from 96,615 to 101,100, through the implemented incremental processing workflow.
        </p>

        <h3 className="mb-6 mt-8 border-b border-white/10 pb-4 text-2xl font-bold text-white">Dimensional Modelling & Business Intelligence</h3>
        <p className="mb-6 leading-relaxed text-gray-300">
          Built fact and dimension models to organize curated business data for analytical querying. Databricks AI/BI dashboards use these models to provide views into key business areas:
        </p>
        <div className="mb-8 grid grid-cols-1 gap-3 sm:grid-cols-2">
          {[
            ["Sales Analysis", "Explore sales performance across the integrated business data."],
            ["Product Analysis", "Analyze product-related performance and trends."],
            ["Customer Analysis", "Support analysis of customer activity and behaviour."],
            ["Market Analysis", "Provide business-facing views for market-level analysis."]
          ].map(([name, detail]) => (
            <div key={name} className="rounded-lg border border-white/10 bg-white/5 p-5">
              <h4 className="mb-1 font-semibold text-white">{name}</h4>
              <p className="text-sm leading-relaxed text-gray-400">{detail}</p>
            </div>
          ))}
        </div>

        <h3 className="mb-6 mt-8 border-b border-white/10 pb-4 text-2xl font-bold text-white">Technology Stack</h3>
        <div className="mb-12 grid grid-cols-1 gap-4 md:grid-cols-2">
          <div className="rounded-xl border border-white/10 bg-white/5 p-5">
            <h4 className="mb-2 font-bold text-white">Data Engineering</h4>
            <p className="text-sm leading-relaxed text-gray-400">Databricks, PySpark, Delta Lake, Python, and SQL for distributed data processing, transformations, and incremental data management.</p>
          </div>
          <div className="rounded-xl border border-white/10 bg-white/5 p-5">
            <h4 className="mb-2 font-bold text-white">Analytics & Reporting</h4>
            <p className="text-sm leading-relaxed text-gray-400">Fact/dimension modelling and Databricks AI/BI dashboards for sales, product, customer, and market analysis.</p>
          </div>
        </div>
      </>
    )

      
  },


  
  {
    title: "AI YouTube Song Analyzer",
    subtitle: "AI-Powered Lyric Understanding & Audience Interpretation Analysis",
    description:
      "An AI-powered application that explores whether listeners truly understand a song's meaning by comparing official lyrics with audience interpretations.",
    image: "/projects/youtube-analyzer.png",
    technologies: [
      "Python",
      "Flask",
      "YouTube API",
      "Genius API",
      "Sentence Transformers",
      "Scikit-learn",
      "LM Studio",
      "Mistral 7B"
    ],
    github: "#",
    live: null,
    content: (
      <>
        <h3 className="text-2xl font-bold text-white border-b border-white/10 pb-4 mb-6 mt-8 first:mt-0">Project Overview</h3>
        <p className="text-gray-300 leading-relaxed mb-6">
          AI YouTube Song Analyzer is an intelligent NLP application designed to explore a fascinating question: <em>"Do listeners truly understand the meaning behind a song?"</em>
        </p>
        <p className="text-gray-300 leading-relaxed mb-6">
          The system combines lyric analysis, semantic similarity modeling, sentiment analysis, and Large Language Models to compare the artist's lyrical expression with how listeners interpret the song. It collects official lyrics through the Genius API and extracts audience opinions from YouTube comments using the YouTube Data API.
        </p>
        <p className="text-gray-300 leading-relaxed mb-8">
          Comments are transformed into semantic embeddings using Sentence Transformers and grouped into meaningful emotional and thematic clusters using KMeans clustering. Finally, a locally hosted LLM (Mistral 7B through LM Studio) analyzes the themes and generates insights about listener interpretations.
        </p>

        <h3 className="text-2xl font-bold text-white border-b border-white/10 pb-4 mb-6 mt-8">The Problem I Solved</h3>
        <p className="text-gray-300 leading-relaxed mb-4">
          Music is a form of emotional communication. An artist writes lyrics with a specific story, emotion, or message, but listeners often interpret songs differently. For example, an artist's song about accepting loss might be interpreted by the audience as a simple breakup song.
        </p>
        <p className="text-gray-300 leading-relaxed mb-8">
          Manually analyzing thousands of listener reactions to see how closely they align with the artist's intent is impossible. <strong className="text-white">The Solution:</strong> This project automatically analyzes what the artist expressed, what listeners understood, and where interpretations align or differ.
        </p>

        <h3 className="text-2xl font-bold text-white border-b border-white/10 pb-4 mb-6 mt-8">Unique Feature: Understanding Alignment Score</h3>
        <div className="rounded-xl border border-red-500/20 bg-red-500/5 p-6 mb-8">
          <p className="text-gray-300 leading-relaxed mb-4">
            Most sentiment analysis systems only answer: <em>"Are people positive or negative?"</em> This system goes further by answering: <strong>"Did people understand the meaning of the song?"</strong>
          </p>
          <p className="text-gray-400 text-sm">
            Example: If lyrics express acceptance, but 80% of comments discuss emotional pain and missing someone, the system identifies the Emotion as "Aligned", Theme as "Partially aligned", and outputs a final <strong>Understanding Score of 75%</strong>.
          </p>
        </div>

        <h3 className="text-2xl font-bold text-white border-b border-white/10 pb-4 mb-6 mt-8">Architecture & Technology Stack</h3>
        <div className="not-prose my-8 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
          <div className="rounded-xl border border-white/10 bg-white/5 p-6 transition-colors hover:bg-white/10">
            <h4 className="mb-2 font-bold text-white">Backend Flow</h4>
            <p className="text-sm text-gray-400">Developed a Flask service to orchestrate the NLP pipeline, manage API integrations, and process AI analysis requests.</p>
          </div>
          <div className="rounded-xl border border-white/10 bg-white/5 p-6 transition-colors hover:bg-white/10">
            <h4 className="mb-2 font-bold text-white">Data Collection</h4>
            <p className="text-sm text-gray-400">Integrated YouTube Data API for extracting listener comments and Genius API for fetching official song lyrics.</p>
          </div>
          <div className="rounded-xl border border-white/10 bg-white/5 p-6 transition-colors hover:bg-white/10">
            <h4 className="mb-2 font-bold text-white">NLP & ML</h4>
            <p className="text-sm text-gray-400">Used Sentence Transformers (all-MiniLM-L6-v2) for semantic embeddings and Scikit-Learn (KMeans) to discover listener themes.</p>
          </div>
          <div className="rounded-xl border border-white/10 bg-white/5 p-6 transition-colors hover:bg-white/10">
            <h4 className="mb-2 font-bold text-white">Local LLM</h4>
            <p className="text-sm text-gray-400">Integrated Mistral 7B via LM Studio to interpret extracted emotional themes and generate human-like insight summaries.</p>
          </div>
        </div>

        <h3 className="text-2xl font-bold text-white border-b border-white/10 pb-4 mb-6 mt-8">System Workflow</h3>
        <div className="mb-8 overflow-x-auto rounded-xl border border-white/10 bg-[#050505] p-6 shadow-inner">
          <pre className="text-xs text-gray-400 font-mono leading-relaxed tracking-wider">
{`                  Song Input
                      |
        ------------------------------
        |                            |
  Genius API                  YouTube API
        |                            |
     Lyrics                  Comments
        |                            |
        ------------------------------
                      |
              Text Preprocessing
                      |
        ------------------------------
        |
 Semantic Embedding Generation
        |
 SentenceTransformer (all-MiniLM-L6-v2)
        |
        |
  -----------------------
  |                     |
Lyrics Embedding   Comment Embeddings
                        |
                  KMeans Clustering
                        |
              Listener Theme Discovery
                        |
                        |
              LM Studio (Mistral 7B)
                        |
                        |
          AI Interpretation Analysis
                        |
                        |
        Understanding Alignment Score`}
          </pre>
        </div>

        <h3 className="text-2xl font-bold text-white border-b border-white/10 pb-4 mb-6 mt-8">Engineering Challenges</h3>
        <div className="space-y-6 mb-12">
          <div className="rounded-xl border border-white/5 bg-black/20 p-6">
            <h4 className="text-lg font-bold text-white mb-3 flex items-center gap-3">
              <span className="flex h-6 w-6 items-center justify-center rounded-full bg-red-500/20 text-red-400 text-xs">1</span>
              Comparing Different Types of Text
            </h4>
            <p className="text-gray-300 mb-2"><strong className="text-white">Problem:</strong> Lyrics are poetic, symbolic, and metaphorical, while comments are informal, short, and emotional. Keyword matching fails.</p>
            <p className="text-gray-400"><strong className="text-red-300">Solution:</strong> Used semantic embeddings (Sentence Transformers) to compare underlying emotional meanings instead of exact words.</p>
          </div>

          <div className="rounded-xl border border-white/5 bg-black/20 p-6">
            <h4 className="text-lg font-bold text-white mb-3 flex items-center gap-3">
              <span className="flex h-6 w-6 items-center justify-center rounded-full bg-red-500/20 text-red-400 text-xs">2</span>
              Discovering Audience Themes
            </h4>
            <p className="text-gray-300 mb-2"><strong className="text-white">Problem:</strong> Thousands of comments contain scattered, varying opinions that are hard to categorize manually.</p>
            <p className="text-gray-400"><strong className="text-red-300">Solution:</strong> Applied unsupervised machine learning (KMeans clustering) on the semantic embeddings to automatically discover and group common emotional patterns.</p>
          </div>

          <div className="rounded-xl border border-white/5 bg-black/20 p-6">
            <h4 className="text-lg font-bold text-white mb-3 flex items-center gap-3">
              <span className="flex h-6 w-6 items-center justify-center rounded-full bg-red-500/20 text-red-400 text-xs">3</span>
              Combining ML and LLM Reasoning
            </h4>
            <p className="text-gray-300 mb-2"><strong className="text-white">Problem:</strong> Machine learning models identify clusters and patterns, but they don't explain the meaning behind those patterns to a user.</p>
            <p className="text-gray-400"><strong className="text-red-300">Solution:</strong> Created a hybrid AI pipeline where traditional ML discovers the clusters, and a local Large Language Model analyzes those clusters to generate human-readable insights.</p>
          </div>
        </div>
      </>
    )
  },

  
{
  title: "Haritha Rice Mill Management System",
  subtitle: "",
  description:
    "An end-to-end rice mill management platform independently led and developed to digitize customer management, paddy orders, processing workflows, rice collections, expenses, notifications, and business reporting, with contributions from a project collaborator.",
  image: "/projects/haritha.jpg",
  technologies: [
    "Next.js",
    "React",
    "TypeScript",
    "MongoDB",
    "Mongoose",
    "JWT Authentication",
    "Firebase Cloud Messaging",
    "Tailwind CSS",
    "Excel / XLSX"
  ],
  github: "https://github.com/SajanaWaidyarathna/haritha-repo-1",
  live: "https://haritha-repo-1.vercel.app/login",
  content: (
    <>
      <div className="mb-10 mt-8 rounded-xl border border-red-500/30 bg-red-500/10 p-6 shadow-[0_0_30px_rgba(239,68,68,0.05)] first:mt-0">
        <div className="flex items-start gap-4">
          <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-red-500/20 text-red-300">
            <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <circle cx="12" cy="12" r="10" />
              <path d="M12 8v4" />
              <path d="M12 16h.01" />
            </svg>
          </span>
          <div>
            <h4 className="mb-1 text-lg font-bold text-white">
              Real time orders tracking application for a rice mill
            </h4>
            <p className="text-sm leading-relaxed text-gray-300">
               Developed as a real-world solution to streamline rice mill operations,
      addressing practical business requirements through digital order
      management, processing workflows, customer management, expense tracking,
      and reporting.
            </p>
          </div>
        </div>
      </div>

      <h3 className="mb-6 mt-8 border-b border-white/10 pb-4 text-2xl font-bold text-white first:mt-0">
        Project Overview
      </h3>

      <p className="mb-6 leading-relaxed text-gray-300">
        Haritha applicatoin is a rice mill management platform designed to bring essential mill operations into one connected system. It supports customer records, paddy intake, order processing, rice collections, expense tracking, notifications, and operational reporting through an administrator workspace, alongside customer-facing order access.
      </p>

      <p className="mb-8 leading-relaxed text-gray-300">
        The application was built around the practical needs of a rice mill, with a responsive interface and Sinhala labels to make everyday workflows easier for non-technical users. It is implemented as a full-stack Next.js application with MongoDB-backed data management and dedicated API routes.
      </p>

      <h3 className="mb-6 mt-8 border-b border-white/10 pb-4 text-2xl font-bold text-white">
        Core Features
      </h3>

      <div className="mb-10 grid grid-cols-1 gap-4 md:grid-cols-2">
        <div className="rounded-xl border border-white/10 bg-white/5 p-5">
          <h4 className="mb-2 font-bold text-white">Customer & Account Management</h4>
          <p className="text-sm leading-relaxed text-gray-400">
            Separate administrator and customer access, secure authentication, customer registration, account activation controls, and password management.
          </p>
        </div>

        <div className="rounded-xl border border-white/10 bg-white/5 p-5">
          <h4 className="mb-2 font-bold text-white">Paddy Order Management</h4>
          <p className="text-sm leading-relaxed text-gray-400">
            Record incoming paddy orders, customer details, received weights, paddy types, special instructions, and manual order priorities.
          </p>
        </div>

        <div className="rounded-xl border border-white/10 bg-white/5 p-5">
          <h4 className="mb-2 font-bold text-white">Processing Plans & Workflow</h4>
          <p className="text-sm leading-relaxed text-gray-400">
            Create daily processing plans, set workload targets, select priority orders, and track orders through heating, drying, and ready-for-collection stages.
          </p>
        </div>

        <div className="rounded-xl border border-white/10 bg-white/5 p-5">
          <h4 className="mb-2 font-bold text-white">Rice Collections & Balances</h4>
          <p className="text-sm leading-relaxed text-gray-400">
            Record final rice weights and individual handovers, support partial collections, preserve collection history, and track remaining quantities and order closure details.
          </p>
        </div>

        <div className="rounded-xl border border-white/10 bg-white/5 p-5">
          <h4 className="mb-2 font-bold text-white">Expense Management</h4>
          <p className="text-sm leading-relaxed text-gray-400">
            Manage gas, labour, grinding, and other expenses using configurable rates and order-related weight calculations.
          </p>
        </div>

        <div className="rounded-xl border border-white/10 bg-white/5 p-5">
          <h4 className="mb-2 font-bold text-white">Reports & Excel Exports</h4>
          <p className="text-sm leading-relaxed text-gray-400">
            Review order, collection, and expense information using date filters, search, summaries, and spreadsheet exports.
          </p>
        </div>

        <div className="rounded-xl border border-white/10 bg-white/5 p-5">
          <h4 className="mb-2 font-bold text-white">Push Notifications</h4>
          <p className="text-sm leading-relaxed text-gray-400">
            Firebase Cloud Messaging supports customer-facing order updates, collection-related notifications, and delayed-order alerts.
          </p>
        </div>

        <div className="rounded-xl border border-white/10 bg-white/5 p-5">
          <h4 className="mb-2 font-bold text-white">Sinhala-First Responsive Interface</h4>
          <p className="text-sm leading-relaxed text-gray-400">
            Mobile-friendly screens and Sinhala interface labels make the platform more approachable for day-to-day rice mill operations.
          </p>
        </div>
      </div>

      <h3 className="mb-6 mt-8 border-b border-white/10 pb-4 text-2xl font-bold text-white">
        Order Lifecycle
      </h3>

      <p className="mb-6 leading-relaxed text-gray-300">
        The order lifecycle tracks paddy from intake through the mill's processing stages and final rice handover. Administrators can update processing statuses, record the final rice weight, and manage complete or partial collections while retaining a history of each handover.
      </p>

      <div className="mb-8 overflow-x-auto rounded-xl border border-white/10 bg-[#050505] p-6">
        <div className="flex min-w-[620px] items-center justify-between gap-3 text-center text-xs font-semibold text-gray-300">
          {[
            "Received",
            "Heating",
            "Drying",
            "Ready for Collection",
            "Partially / Fully Collected"
          ].map((stage, index) => (
            <React.Fragment key={stage}>
              <div className="flex min-h-16 flex-1 items-center justify-center rounded-lg border border-red-400/20 bg-red-400/10 px-3 py-2">
                {stage}
              </div>
              {index !== 4 && (
                <span className="text-red-300">→</span>
              )}
            </React.Fragment>
          ))}
        </div>
      </div>

      <h3 className="mb-6 mt-8 border-b border-white/10 pb-4 text-2xl font-bold text-white">
        Technical Implementation
      </h3>

      <ul className="mb-8 list-disc space-y-3 pl-6 text-gray-300 marker:text-red-400">
        <li>
          <strong className="text-white">Full-Stack Application:</strong>{" "}
          Developed with Next.js App Router, React, and TypeScript, with API routes handling application operations and business logic.
        </li>
        <li>
          <strong className="text-white">Database Design:</strong>{" "}
          Used MongoDB and Mongoose models to manage users, orders, collections, expenses, processing plans, and related records.
        </li>
        <li>
          <strong className="text-white">Authentication & Authorization:</strong>{" "}
          Implemented JWT-based authentication with cookie-backed sessions and role-aware access for administrators and customers.
        </li>
        <li>
          <strong className="text-white">Notifications:</strong>{" "}
          Integrated Firebase Cloud Messaging for web push notifications and order-related alerts.
        </li>
        <li>
          <strong className="text-white">Operational Reporting:</strong>{" "}
          Implemented filtered reporting, collection and expense summaries, and Excel export functionality.
        </li>
        <li>
          <strong className="text-white">Deployment:</strong>{" "}
          Deployed the application through Vercel with a cloud-hosted MongoDB database.
        </li>
      </ul>

      <h3 className="mb-6 mt-8 border-b border-white/10 pb-4 text-2xl font-bold text-white">
        Technology Stack
      </h3>

      <div className="mb-12 grid grid-cols-1 gap-4 md:grid-cols-2">
        <div className="rounded-xl border border-white/10 bg-white/5 p-5">
          <h4 className="mb-2 font-bold text-white">Frontend & Application</h4>
          <p className="text-sm leading-relaxed text-gray-400">
            Next.js, React, TypeScript, Tailwind CSS, and Next.js App Router.
          </p>
        </div>

        <div className="rounded-xl border border-white/10 bg-white/5 p-5">
          <h4 className="mb-2 font-bold text-white">Backend & Database</h4>
          <p className="text-sm leading-relaxed text-gray-400">
            Next.js API routes, MongoDB, Mongoose, JWT authentication, and cookie-based sessions.
          </p>
        </div>

        <div className="rounded-xl border border-white/10 bg-white/5 p-5">
          <h4 className="mb-2 font-bold text-white">Notifications & Deployment</h4>
          <p className="text-sm leading-relaxed text-gray-400">
            Firebase Cloud Messaging and Vercel.
          </p>
        </div>

        <div className="rounded-xl border border-white/10 bg-white/5 p-5">
          <h4 className="mb-2 font-bold text-white">Reporting & Exports</h4>
          <p className="text-sm leading-relaxed text-gray-400">
            Operational dashboards, filtered reports, collection and expense summaries, and Excel spreadsheet exports.
          </p>
        </div>
      </div>
    </>
  )
}
,
  {
    title: "Luxe Studio",
    subtitle: "Full-Stack Salon Appointment & Management Platform",
    description:
      "A complete salon management system enabling customers to book appointments and administrators to manage services and business workflows.",
    image: "/projects/luxestudio.png",
    technologies: [
      "Next.js",
      "NestJS",
      "TypeScript",
      "PostgreSQL",
      "JWT",
      "TypeORM"
    ],
    github: "https://github.com/SajanaWaidyarathna/Studio-LUXE.git",
    live: "https://github.com/SajanaWaidyarathna/Studio-LUXE.git",
    content: (
      <>
        <h3 className="text-2xl font-bold text-white border-b border-white/10 pb-4 mb-6 mt-8 first:mt-0">Project Overview</h3>
        <p className="text-gray-300 leading-relaxed mb-6">
          Luxe Studio is a modern full-stack appointment management system built for premium salons and beauty studios. The platform bridges the gap between customers and salon administrators by providing an easy-to-use booking experience and an efficient management dashboard.
        </p>
        <p className="text-gray-300 leading-relaxed mb-8">
          Customers can browse available services and make appointments, while administrators can manage services, monitor bookings, and control appointment statuses. The application follows a scalable backend architecture with secure authentication, RESTful APIs, database management, and modern frontend development practices.
        </p>

        <h3 className="text-2xl font-bold text-white border-b border-white/10 pb-4 mb-6 mt-8">The Problem & Solution</h3>
        <p className="text-gray-300 leading-relaxed mb-4">
          Traditional salons often manage bookings through phone calls, WhatsApp messages, and manual paper calendars. This leads to double bookings, difficulty tracking appointments, and a lack of centralized customer information.
        </p>
        <p className="text-gray-300 leading-relaxed mb-8">
          <strong className="text-white">The Solution:</strong> I developed a digital solution to replace manual salon appointment management by providing online appointment booking, centralized booking management, service management, and a dedicated admin control panel.
        </p>

        <h3 className="text-2xl font-bold text-white border-b border-white/10 pb-4 mb-6 mt-8">Architecture & Technology Stack</h3>
        <div className="not-prose my-8 grid grid-cols-1 gap-6 md:grid-cols-3">
          <div className="rounded-xl border border-white/10 bg-white/5 p-6 transition-colors hover:bg-white/10">
            <h4 className="mb-2 font-bold text-white">Frontend</h4>
            <p className="text-sm text-gray-400">Built a responsive user interface using Next.js 15 and TypeScript with Tailwind CSS, utilizing reusable components and modern architecture.</p>
          </div>
          <div className="rounded-xl border border-white/10 bg-white/5 p-6 transition-colors hover:bg-white/10">
            <h4 className="mb-2 font-bold text-white">Backend</h4>
            <p className="text-sm text-gray-400">Developed a modular architecture using NestJS, implementing JWT authentication, REST APIs, Swagger documentation, and business logic separation.</p>
          </div>
          <div className="rounded-xl border border-white/10 bg-white/5 p-6 transition-colors hover:bg-white/10">
            <h4 className="mb-2 font-bold text-white">Database</h4>
            <p className="text-sm text-gray-400">Designed relational database models in Neon PostgreSQL using TypeORM for users, services, and bookings while maintaining strict entity relationships.</p>
          </div>
        </div>

        <h3 className="text-2xl font-bold text-white border-b border-white/10 pb-4 mb-6 mt-8">Key Features</h3>
        <ul className="list-disc pl-6 space-y-4 text-gray-300 mb-8 marker:text-red-400">
          <li><strong className="text-white">Customer Booking System:</strong> Customers can browse salon services and create appointments with selected dates and times through an intuitive booking workflow.</li>
          <li><strong className="text-white">Secure Authentication:</strong> Implemented secure JWT-based authentication with protected routes and role-based access control for administrative operations.</li>
          <li><strong className="text-white">Admin Dashboard:</strong> An administrative control panel that allows salon staff to manage services and monitor customer appointments efficiently.</li>
          <li><strong className="text-white">Booking Management:</strong> End-to-end appointment lifecycle management (Pending → Confirmed → Completed/Cancelled) with status tracking and validation rules.</li>
          <li><strong className="text-white">RESTful API Design:</strong> Designed clean, scalable REST APIs following backend best practices (e.g., <code className="bg-black/30 px-2 py-1 rounded text-red-300 text-sm">GET /services</code>, <code className="bg-black/30 px-2 py-1 rounded text-red-300 text-sm">PATCH /bookings/:id/status</code>).</li>
        </ul>

        <h3 className="text-2xl font-bold text-white border-b border-white/10 pb-4 mb-6 mt-8">Engineering Challenges</h3>
        <div className="space-y-6 mb-12">
          <div className="rounded-xl border border-white/5 bg-black/20 p-6">
            <h4 className="text-lg font-bold text-white mb-3 flex items-center gap-3">
              <span className="flex h-6 w-6 items-center justify-center rounded-full bg-red-500/20 text-red-400 text-xs">1</span>
              Authentication & Role-Based Access
            </h4>
            <p className="text-gray-300 mb-2"><strong className="text-white">Problem:</strong> Protecting administrative features while allowing public booking access without friction.</p>
            <p className="text-gray-400"><strong className="text-red-300">Solution:</strong> Implemented JWT authentication with route guards in NestJS to seamlessly secure private endpoints while keeping public data accessible.</p>
          </div>

          <div className="rounded-xl border border-white/5 bg-black/20 p-6">
            <h4 className="text-lg font-bold text-white mb-3 flex items-center gap-3">
              <span className="flex h-6 w-6 items-center justify-center rounded-full bg-red-500/20 text-red-400 text-xs">2</span>
              Relational Data Integrity
            </h4>
            <p className="text-gray-300 mb-2"><strong className="text-white">Problem:</strong> Ensuring bookings map correctly to existing services and users without orphaned records.</p>
            <p className="text-gray-400"><strong className="text-red-300">Solution:</strong> Created strict relational database relationships (One-to-Many, Many-to-One) between services, users, and bookings using TypeORM entities.</p>
          </div>

          <div className="rounded-xl border border-white/5 bg-black/20 p-6">
            <h4 className="text-lg font-bold text-white mb-3 flex items-center gap-3">
              <span className="flex h-6 w-6 items-center justify-center rounded-full bg-red-500/20 text-red-400 text-xs">3</span>
              Independent Deployments
            </h4>
            <p className="text-gray-300 mb-2"><strong className="text-white">Problem:</strong> Managing separate environments for frontend and backend architectures.</p>
            <p className="text-gray-400"><strong className="text-red-300">Solution:</strong> Deployed frontend and backend separately using cloud platforms, while securely configuring environment variables and production database connections.</p>
          </div>
        </div>
      </>
    )
  },
  {
    title: "AquaGuard",
    subtitle: "Predictive IoT-Based Smart Aquarium Monitoring & Fish Health Decision Support System",
    description:
      "An intelligent aquarium management platform combining IoT sensors, machine learning, and analytics to predict fish stress risks and provide proactive environmental recommendations.",
    image: "/projects/aquaguard.png",
    technologies: [
      "ESP32",
      "React.js",
      "FastAPI",
      "MongoDB",
      "Python",
      "Machine Learning",
      "IoT",
      "REST APIs"
    ],
    github: "https://github.com/Senash0813/prediction-system-for-aquarium-tanks.git",
    live: "https://drive.google.com/file/d/1ncS4Uu3UUuOIqgTWrWcF-jpx0a8N6dD2/view?usp=drive_link",
    content: (
      <>
        <h3 className="text-2xl font-bold text-white border-b border-white/10 pb-4 mb-6 mt-8 first:mt-0">Project Overview</h3>
        <p className="text-gray-300 leading-relaxed mb-6">
          AquaGuard is a predictive IoT-based aquarium management platform designed to transform traditional aquarium maintenance into an intelligent, data-driven decision-support system. It moves beyond simple monitoring by proactively analyzing water quality parameters to prevent fish stress.
        </p>
        <p className="text-gray-300 leading-relaxed mb-8">
          The system uses ESP32-based IoT devices to collect real-time environmental data, including temperature, pH, turbidity, Total Dissolved Solids (TDS), and light intensity. The data is processed through a cloud-based analytics pipeline and presented through an interactive dashboard offering historical trends, predictive insights, and actionable recommendations.
        </p>

        <h3 className="text-2xl font-bold text-white border-b border-white/10 pb-4 mb-6 mt-8">The Problem we Solved</h3>
        <p className="text-gray-300 leading-relaxed mb-4">
          Traditional aquarium maintenance relies on manual observation, meaning problems are often detected too late (e.g., when water is visibly polluted or fish show stress symptoms). Routine checks for pH and temperature are inconsistent and time-consuming.
        </p>
        <p className="text-gray-300 leading-relaxed mb-8">
          Furthermore, raw sensor values alone are not useful. An owner seeing <code className="bg-black/30 px-1 rounded text-red-300 text-sm">pH: 6.8</code> needs to know, <em>"Is my fish currently at risk?"</em> and <em>"What action should I take?"</em> <strong className="text-white">AquaGuard solves this</strong> by contextualizing the data into early warnings and recommendations.
        </p>

        <h3 className="text-2xl font-bold text-white border-b border-white/10 pb-4 mb-6 mt-8">Architecture & Technology Stack</h3>
        <div className="not-prose my-8 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
          <div className="rounded-xl border border-white/10 bg-white/5 p-6 transition-colors hover:bg-white/10">
            <h4 className="mb-2 font-bold text-white">IoT Hardware</h4>
            <p className="text-sm text-gray-400">Utilized ESP32 edge devices for real-time sensor data collection (pH, TDS, Turbidity, Temp) and cloud communication.</p>
          </div>
          <div className="rounded-xl border border-white/10 bg-white/5 p-6 transition-colors hover:bg-white/10">
            <h4 className="mb-2 font-bold text-white">Backend</h4>
            <p className="text-sm text-gray-400">Developed a FastAPI backend to handle REST API endpoints, process incoming telemetry, and orchestrate analytics integration.</p>
          </div>
          <div className="rounded-xl border border-white/10 bg-white/5 p-6 transition-colors hover:bg-white/10">
            <h4 className="mb-2 font-bold text-white">Frontend</h4>
            <p className="text-sm text-gray-400">Built an interactive React.js dashboard for rich data visualization, predictive alerting, and real-time environment status.</p>
          </div>
          <div className="rounded-xl border border-white/10 bg-white/5 p-6 transition-colors hover:bg-white/10">
            <h4 className="mb-2 font-bold text-white">Data & ML</h4>
            <p className="text-sm text-gray-400">Stored historical telemetry in MongoDB and applied Machine Learning models to identify stress patterns and risk probability.</p>
          </div>
        </div>

        <h3 className="text-2xl font-bold text-white border-b border-white/10 pb-4 mb-6 mt-8">System Architecture Pipeline</h3>
        <div className="mb-8 overflow-x-auto rounded-xl border border-white/10 bg-[#050505] p-6 shadow-inner">
          <pre className="text-xs text-blue-100/70 font-mono leading-relaxed tracking-wider">
{`                 Aquarium
                    |
              ESP32 Device
                    |
        -------------------------
        |     |      |          |
   Temp    pH   TDS   Turbidity Light
                    |
              REST API
                    |
           FastAPI Backend
                    |
        -------------------------
        |                       |
 Data Processing       ML Analytics
        |                       |
        -------------------------
                    |
             MongoDB Database
                    |
             React Dashboard
                    |
           Fish Health Insights`}
          </pre>
        </div>

        <h3 className="text-2xl font-bold text-white border-b border-white/10 pb-4 mb-6 mt-8">Core Innovations</h3>
        
        <div className="space-y-8 mb-10">
          <div>
            <h4 className="text-lg font-bold text-white mb-2 text-red-200">1. Hybrid Predictive Analytics Engine</h4>
            <p className="text-gray-300 text-sm leading-relaxed mb-2">
              Designed a fish stress risk assessment module that analyzes multiple biological factors simultaneously. Instead of relying purely on ML, the system combines:
            </p>
            <ul className="list-disc pl-5 space-y-2 text-sm text-gray-400">
              <li><strong className="text-gray-200">Rule-Based Assessment:</strong> Expert logic identifying dangerous conditions (e.g., <em>IF Temp {'>'} optimal AND pH changes rapidly THEN Increase risk</em>).</li>
              <li><strong className="text-gray-200">Machine Learning Prediction:</strong> Learning environmental patterns over time to predict future probability of biological stress.</li>
            </ul>
          </div>

          <div>
            <h4 className="text-lg font-bold text-white mb-2 text-red-200">2. Early Warning & Predictive Insights</h4>
            <p className="text-gray-300 text-sm leading-relaxed mb-3">
              Most IoT systems stop at displaying current data. AquaGuard analyzes historical patterns to predict issues before they occur. For instance, if temperature is 30°C while pH is dropping, the system flags a <em>"High stress probability within the next 30 minutes."</em>
            </p>
          </div>

          <div>
            <h4 className="text-lg font-bold text-white mb-2 text-red-200">3. AI Aquarium Assistant</h4>
            <p className="text-gray-300 text-sm leading-relaxed mb-4">
              Integrated an AI assistant to explain sensor conditions and suggest actions. If a user asks, <em>"Why is my fish stress level high?"</em>, the system intelligently correlates the data to respond: <em>"The stress level increased because temperature exceeded the recommended range while turbidity increased. Consider checking filtration."</em>
            </p>
          </div>
        </div>

        <h3 className="text-2xl font-bold text-white border-b border-white/10 pb-4 mb-6 mt-12">Engineering Challenges</h3>
        <div className="space-y-6 mb-12">
          <div className="rounded-xl border border-white/5 bg-black/20 p-6">
            <h4 className="text-lg font-bold text-white mb-3 flex items-center gap-3">
              <span className="flex h-6 w-6 items-center justify-center rounded-full bg-red-500/20 text-red-400 text-xs">1</span>
              Combining IoT Data with AI
            </h4>
            <p className="text-gray-300 mb-2"><strong className="text-white">Problem:</strong> Raw hardware sensor data is highly continuous and frequently noisy.</p>
            <p className="text-gray-400"><strong className="text-red-300">Solution:</strong> Built a robust data preprocessing pipeline to clean, normalize, and transform raw hardware telemetry into meaningful features for the analytics engine.</p>
          </div>

          <div className="rounded-xl border border-white/5 bg-black/20 p-6">
            <h4 className="text-lg font-bold text-white mb-3 flex items-center gap-3">
              <span className="flex h-6 w-6 items-center justify-center rounded-full bg-red-500/20 text-red-400 text-xs">2</span>
              Predicting Biological Behaviour
            </h4>
            <p className="text-gray-300 mb-2"><strong className="text-white">Problem:</strong> Aquatic stress cannot be determined by a single threshold trigger; it is dependent on complex environmental interactions.</p>
            <p className="text-gray-400"><strong className="text-red-300">Solution:</strong> Transitioned from single-parameter alerts to a multi-parameter hybrid assessment model incorporating both established biological rules and machine learning.</p>
          </div>

          <div className="rounded-xl border border-white/5 bg-black/20 p-6">
            <h4 className="text-lg font-bold text-white mb-3 flex items-center gap-3">
              <span className="flex h-6 w-6 items-center justify-center rounded-full bg-red-500/20 text-red-400 text-xs">3</span>
              Making Predictions Understandable
            </h4>
            <p className="text-gray-300 mb-2"><strong className="text-white">Problem:</strong> Users cannot interpret raw statistical ML outputs or probability vectors.</p>
            <p className="text-gray-400"><strong className="text-red-300">Solution:</strong> Translated all predictive model outputs into highly readable risk scores, identified root causes, and presented actionable recommendations on the UI.</p>
          </div>
        </div>
      </>
    )
  },
 {
    title: "Fleet Manager",
    subtitle: "Enterprise Vehicle & Transport Management System",
    description:
      "A full-stack business management platform designed to digitize transport operations, handling vehicle dispatch, driver scheduling, maintenance tracking, and operational expenses.",
    image: "/projects/fleet-manager.png",
    technologies: [
      "Next.js",
      "Node.js",
      "MongoDB",
      "React",
      "REST APIs",
      "Tailwind CSS"
    ],
    github: "https://github.com/SajanaWaidyarathna/vehicle.git",
    live: "https://fleet-manager-23.vercel.app/",
    content: (
      <>
        <h3 className="text-2xl font-bold text-white border-b border-white/10 pb-4 mb-6 mt-8 first:mt-0">Project Overview</h3>
        <p className="text-gray-300 leading-relaxed mb-6">
          Fleet Manager is a full-stack enterprise platform built to streamline the logistics of a transport and travel service. Managing a fleet involves tracking multiple moving parts—from dispatching drivers and scheduling vehicle maintenance to logging trip details and calculating operational expenses. 
        </p>
        <p className="text-gray-300 leading-relaxed mb-8">
          This system digitizes those operations into a centralized, easy-to-use dashboard. Built with a modern JavaScript stack, it provides administrators with real-time oversight of their vehicles, ensuring efficient scheduling, reduced downtime, and accurate financial tracking.
        </p>

        <h3 className="text-2xl font-bold text-white border-b border-white/10 pb-4 mb-6 mt-8">The Problem & Solution</h3>
        <p className="text-gray-300 leading-relaxed mb-4">
          Many transport businesses still rely on fragmented tools like spreadsheets, whiteboards, or paper records to manage their daily operations. This leads to critical errors such as double-booking a vehicle, assigning unavailable drivers, missing preventive maintenance windows, and disorganized expense tracking.
        </p>
        <p className="text-gray-300 leading-relaxed mb-8">
          <strong className="text-white">The Solution:</strong> I developed a unified digital ecosystem that enforces strict scheduling logic, centralizes vehicle and driver data, and automates operational workflows. This shifts fleet management from a reactive, messy process to a proactive, data-driven operation.
        </p>

        <h3 className="text-2xl font-bold text-white border-b border-white/10 pb-4 mb-6 mt-8">Architecture & Technology Stack</h3>
        <div className="not-prose my-8 grid grid-cols-1 gap-6 md:grid-cols-3">
          <div className="rounded-xl border border-white/10 bg-white/5 p-6 transition-colors hover:bg-white/10">
            <h4 className="mb-2 font-bold text-white">Frontend</h4>
            <p className="text-sm text-gray-400">Built an interactive and highly responsive administrative dashboard using React and Next.js, optimized for quick data entry and real-time metric tracking.</p>
          </div>
          <div className="rounded-xl border border-white/10 bg-white/5 p-6 transition-colors hover:bg-white/10">
            <h4 className="mb-2 font-bold text-white">Backend</h4>
            <p className="text-sm text-gray-400">Developed a robust Node.js backend to handle business logic, process RESTful API requests, and manage complex scheduling validations securely.</p>
          </div>
          <div className="rounded-xl border border-white/10 bg-white/5 p-6 transition-colors hover:bg-white/10">
            <h4 className="mb-2 font-bold text-white">Database</h4>
            <p className="text-sm text-gray-400">Utilized MongoDB’s flexible NoSQL document structure to store diverse vehicle specifications, dynamic hire records, and unstructured expense logs.</p>
          </div>
        </div>

        <h3 className="text-2xl font-bold text-white border-b border-white/10 pb-4 mb-6 mt-8">Key Features</h3>
        <ul className="list-disc pl-6 space-y-4 text-gray-300 mb-8 marker:text-red-400">
          <li><strong className="text-white">Vehicle & Maintenance Tracking:</strong> Maintains detailed profiles for each vehicle in the fleet, tracking current status, mileage, and scheduled maintenance windows.</li>
          <li><strong className="text-white">Driver & Hire Management:</strong> A scheduling engine that allows admins to assign drivers and vehicles to specific hires, preventing overlap and scheduling conflicts.</li>
          <li><strong className="text-white">Financial & Expense Logging:</strong> Tools to track trip-specific operational costs (fuel, tolls, repairs) to calculate the true profitability of individual hires.</li>
          <li><strong className="text-white">Operational Dashboard:</strong> A high-level overview providing quick insights into fleet availability, active trips, and pending maintenance tasks.</li>
        </ul>

        <h3 className="text-2xl font-bold text-white border-b border-white/10 pb-4 mb-6 mt-8">Engineering Challenges</h3>
        <div className="space-y-6 mb-12">
          <div className="rounded-xl border border-white/5 bg-black/20 p-6">
            <h4 className="text-lg font-bold text-white mb-3 flex items-center gap-3">
              <span className="flex h-6 w-6 items-center justify-center rounded-full bg-red-500/20 text-red-400 text-xs">1</span>
              Complex Scheduling Logic
            </h4>
            <p className="text-gray-300 mb-2"><strong className="text-white">Problem:</strong> Ensuring that neither a driver nor a vehicle could be double-booked for overlapping date and time ranges.</p>
            <p className="text-gray-400"><strong className="text-red-300">Solution:</strong> Implemented strict date-range querying and validation logic on the Node.js backend to intercept and reject conflicting hire assignments before they reach the database.</p>
          </div>

          <div className="rounded-xl border border-white/5 bg-black/20 p-6">
            <h4 className="text-lg font-bold text-white mb-3 flex items-center gap-3">
              <span className="flex h-6 w-6 items-center justify-center rounded-full bg-red-500/20 text-red-400 text-xs">2</span>
              Flexible Data Schemas
            </h4>
            <p className="text-gray-300 mb-2"><strong className="text-white">Problem:</strong> A transport fleet consists of highly varied assets (e.g., hybrid cars, diesel vans) with differing maintenance needs and specifications.</p>
            <p className="text-gray-400"><strong className="text-red-300">Solution:</strong> Leveraged MongoDB's schemaless design to create adaptable data models, allowing diverse vehicle attributes to be stored without requiring rigid database migrations.</p>
          </div>
        </div>
      </>
    )
  },
  {
    title: "Semantic Search Engine",
    subtitle: "AI-Powered Contextual Movie Discovery Platform",
    description:
      "An innovative search engine leveraging semantic AI models to allow users to discover movies based on plot descriptions, themes, and abstract concepts rather than exact keywords.",
    image: "/projects/search-engine.png",
    technologies: [
      "Python",
      "Streamlit",
      "Elasticsearch",
      "SentenceTransformers",
      "Vector Search",
      "NLP"
    ],
    github: "https://github.com/HatakeKakashiD/Sementic-Search-Engine",
    live: "https://github.com/HatakeKakashiD/Sementic-Search-Engine",
    content: (
      <>
        <h3 className="text-2xl font-bold text-white border-b border-white/10 pb-4 mb-6 mt-8 first:mt-0">Project Overview</h3>
        <p className="text-gray-300 leading-relaxed mb-6">
          The Semantic Search Engine is an AI-powered discovery tool designed to revolutionize how users find content on streaming platforms. Instead of relying on exact titles or actor names, this system allows users to query for movies based on vague plot descriptions, abstract themes, or emotional tones.
        </p>
        <p className="text-gray-300 leading-relaxed mb-8">
          By leveraging pre-trained NLP models (SentenceTransformers) and Elasticsearch, the engine converts both movie plots and user queries into dense mathematical vectors. It then performs high-speed similarity matching to provide highly contextual and relevant results, bridging the gap between human memory and database catalogs.
        </p>

        <h3 className="text-2xl font-bold text-white border-b border-white/10 pb-4 mb-6 mt-8">The Problem & Solution</h3>
        <p className="text-gray-300 leading-relaxed mb-4">
          Traditional streaming search engines rely on lexical matching (exact keywords). If a user remembers a storyline—such as <em>"a movie about a thief who steals secrets from people's dreams"</em>—but forgets the title <em>(Inception)</em>, a standard keyword search will likely fail and return zero results, leading to user frustration.
        </p>
        <p className="text-gray-300 leading-relaxed mb-8">
          <strong className="text-white">The Solution:</strong> I implemented a semantic search model that understands context and meaning rather than just matching text characters. This intuitive approach helps users find movies based on vague details, enables the discovery of similar themes, and drastically enhances overall user engagement.
        </p>

        <h3 className="text-2xl font-bold text-white border-b border-white/10 pb-4 mb-6 mt-8">Architecture & Technology Stack</h3>
        <div className="not-prose my-8 grid grid-cols-1 gap-6 md:grid-cols-3">
          <div className="rounded-xl border border-white/10 bg-white/5 p-6 transition-colors hover:bg-white/10">
            <h4 className="mb-2 font-bold text-white">AI & NLP</h4>
            <p className="text-sm text-gray-400">Utilized Python and SentenceTransformers to generate dense vector embeddings of thousands of movie plots and user search queries.</p>
          </div>
          <div className="rounded-xl border border-white/10 bg-white/5 p-6 transition-colors hover:bg-white/10">
            <h4 className="mb-2 font-bold text-white">Vector Database</h4>
            <p className="text-sm text-gray-400">Integrated Elasticsearch to store multi-dimensional embeddings and perform highly optimized k-Nearest Neighbor (k-NN) similarity searches.</p>
          </div>
          <div className="rounded-xl border border-white/10 bg-white/5 p-6 transition-colors hover:bg-white/10">
            <h4 className="mb-2 font-bold text-white">Interactive UI</h4>
            <p className="text-sm text-gray-400">Developed a responsive, lightweight user interface using Streamlit to rapidly prototype and demonstrate the search capabilities in real-time.</p>
          </div>
        </div>

        <h3 className="text-2xl font-bold text-white border-b border-white/10 pb-4 mb-6 mt-8">Business Value & Key Features</h3>
        <ul className="list-disc pl-6 space-y-4 text-gray-300 mb-8 marker:text-red-400">
          <li><strong className="text-white">Concept-Based Querying:</strong> Users can search using natural language (e.g., <em>"stranded on a desert island with a volleyball"</em>) to find contextually relevant movies.</li>
          <li><strong className="text-white">Transformational Streaming Value:</strong> Differentiates platforms by providing a highly user-centric feature that significantly improves content discoverability.</li>
          <li><strong className="text-white">Thematic Discovery:</strong> Automatically links movies with similar underlying themes and genres, supporting more robust, personalized recommendation engines.</li>
          <li><strong className="text-white">Increased Retention:</strong> Reduces search friction and user churn by ensuring users successfully find satisfying content even with imperfect memory.</li>
        </ul>

        <h3 className="text-2xl font-bold text-white border-b border-white/10 pb-4 mb-6 mt-8">Engineering Challenges</h3>
        <div className="space-y-6 mb-12">
          <div className="rounded-xl border border-white/5 bg-black/20 p-6">
            <h4 className="text-lg font-bold text-white mb-3 flex items-center gap-3">
              <span className="flex h-6 w-6 items-center justify-center rounded-full bg-red-500/20 text-red-400 text-xs">1</span>
              Bridging the Vocabulary Gap
            </h4>
            <p className="text-gray-300 mb-2"><strong className="text-white">Problem:</strong> Users rarely describe a movie using the exact words found in its official synopsis.</p>
            <p className="text-gray-400"><strong className="text-red-300">Solution:</strong> Processed the dataset through a pre-trained transformer model to map text into a semantic vector space, ensuring that synonyms and abstract concepts cluster together accurately.</p>
          </div>

          <div className="rounded-xl border border-white/5 bg-black/20 p-6">
            <h4 className="text-lg font-bold text-white mb-3 flex items-center gap-3">
              <span className="flex h-6 w-6 items-center justify-center rounded-full bg-red-500/20 text-red-400 text-xs">2</span>
              Search Scalability & Speed
            </h4>
            <p className="text-gray-300 mb-2"><strong className="text-white">Problem:</strong> Calculating the mathematical distance between a user query vector and every single movie plot vector in a large database is computationally expensive and slow.</p>
            <p className="text-gray-400"><strong className="text-red-300">Solution:</strong> Implemented Elasticsearch's vector search capabilities to index the embeddings, allowing the system to perform sub-second Approximate Nearest Neighbor (ANN) searches across the entire catalog.</p>
          </div>
        </div>
      </>
    )
  }
  
  
  


  

];
