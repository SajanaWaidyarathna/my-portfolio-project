import type { CaseStudy } from "../types";

export const semanticSearch: CaseStudy = {
  sections: [
    {
      heading: "Overview",
      body: [
        "Semantic Search Engine is an AI movie discovery tool for streaming platforms. Users search by vague plot descriptions, themes or emotional tone instead of titles or actor names.",
        "SentenceTransformers models turn movie plots and queries into dense vectors, and Elasticsearch runs fast similarity matching to return results that fit the query's meaning.",
      ],
    },
    {
      heading: "Problem and approach",
      body: [
        "Streaming search usually relies on lexical matching (exact keywords). Someone who remembers \"a movie about a thief who steals secrets from people's dreams\" but not the title (Inception) will likely get zero results, which frustrates users.",
        "I implemented a semantic search model that matches on meaning rather than characters. It finds movies from vague details and surfaces films with similar themes.",
      ],
    },
    {
      heading: "How it works",
      table: {
        head: ["Layer", "Role"],
        rows: [
          ["AI and NLP", "Python and SentenceTransformers embed thousands of movie plots and every search query."],
          ["Vector database", "Elasticsearch stores the embeddings and runs optimized k-Nearest Neighbor (k-NN) similarity searches."],
          ["Interface", "A lightweight, responsive Streamlit UI for fast prototyping and live demos."],
        ],
      },
    },
    {
      heading: "What it offers",
      list: [
        "Natural language queries, such as \"stranded on a desert island with a volleyball\", return relevant movies.",
                "Automatic links between movies with similar themes and genres, which can support personalized recommendations.",
        "People who half-remember a film can still find it.",
      ],
    },
    {
      heading: "What was hard",
      list: [
        "Vocabulary mismatch: people rarely use the words in a movie's synopsis. A pre-trained transformer maps the dataset into a semantic vector space where synonyms and abstract concepts cluster together.",
        "Speed: comparing a query vector against every plot vector in a large database is slow and expensive. Elasticsearch indexes the embeddings for sub-second Approximate Nearest Neighbor (ANN) search across the catalog.",
      ],
    },
  ],
};
