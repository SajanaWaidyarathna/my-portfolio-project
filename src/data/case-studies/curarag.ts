import type { CaseStudy } from "../types";

export const curarag: CaseStudy = {
  sections: [
    {
      heading: "Overview",
      body: [
        "CuraRAG is a final year research project: a multi-stage medical question answering system built to reduce LLM hallucination. It runs over a domain-specific medical corpus of more than 6 million medical records.",
        "Traditional RAG adds external knowledge but relies on simple retrieval and static prompting, which fails when the evidence is incomplete, unreliable, or outside the model's knowledge domain. CuraRAG shifts the focus from retrieval to evidence-aware generation control: what the LLM may say depends on the quality and reliability of the evidence it retrieved.",
      ],
    },
    {
      heading: "The problem with standard RAG",
      body: [
        "In medicine, wrong information can be fatal. Standard RAG assumes that if documents were retrieved, the answer will be reliable. That leaves three gaps:",
      ],
      list: [
        "Poor evidence: documents can be irrelevant, outdated, or from low-authority sources.",
        "Static prompting: the same instruction (\"Answer using the provided context\") is used even when evidence is weak.",
        "No transparency: the system cannot say which source supports an answer or how reliable it was.",
      ],
    },
    {
      heading: "How it works",
      body: [
        "Standard RAG retrieves, then generates. CuraRAG retrieves, validates, then generates.",
      ],
      list: [
        "Semantic scope gate: the query is embedded and compared against medical domain representations, and non-medical questions are rejected before processing starts.",
        "FAISS retrieval pulls candidate documents for valid medical queries.",
        "Phase 1, answerability: each document is scored on whether it can answer the question, with Score = 0.7 × Passage Sim + 0.3 × Title Sim.",
        "Phase 2, source authority: Semantic Scholar metadata (publication year, citation count, study quality) shows how reliable each source is.",
        "Adaptive generation: both checks feed an evidence verification score. An Instructor LLM turns that score into a policy and a dynamic prompt for the Answer Generation LLM. Weak evidence forces a limited response with a medical disclaimer. One example policy sets answer_mode to \"evidence_based\", adds the constraints \"include limitations\" and \"avoid assumptions\", and allows only DOC_101 and DOC_205.",
        "Claim-level traceability: each claim in the answer is deterministically linked to its supporting documents, for example \"Patients with condition X may benefit from treatment Y. [DOC_152]\".",
      ],
    },
    {
      heading: "Results",
      body: [
        "I ran ablation studies comparing the full pipeline against static prompting and against no validation.",
      ],
      table: {
        head: ["Metric", "Score", "Note"],
        rows: [
          ["Hit rate", "0.85", "Up from 0.75"],
          ["Faithfulness", "9.10 / 10", ""],
          ["Groundedness", "8.30 / 10", ""],
          ["Coverage", "8.00 / 10", ""],
        ],
      },
    },
    {
      heading: "What was hard",
      list: [
        "Measuring evidence quality: in medicine, semantic similarity does not mean trustworthy. The answer was a multi-dimensional score combining relevance, authority, recency, and evidence strength.",
        "Controlling LLM behavior: one static prompt cannot safely cover every edge case and evidence level. The answer was the dual-LLM design, where the Instructor LLM restricts the Answer Generation LLM based on real-time validation scores.",
      ],
    },
  ],
};
