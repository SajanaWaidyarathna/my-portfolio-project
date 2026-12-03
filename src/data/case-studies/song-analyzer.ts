import type { CaseStudy } from "../types";

export const songAnalyzer: CaseStudy = {
  sections: [
    {
      heading: "Overview",
      body: [
        "AI YouTube Song Analyzer is an NLP application that explores whether listeners understand what a song is really about. It compares the official lyrics with what the audience says in YouTube comments.",
        "It combines lyric analysis, semantic similarity, sentiment analysis and a large language model to compare the artist's message with the listeners' reading of it.",
      ],
    },
    {
      heading: "The problem",
      body: [
        "Artists write songs around a specific story, emotion or message, but listeners often read them differently. A song about accepting loss can be heard as a simple breakup song.",
        "Checking thousands of reactions against the artist's intent by hand is impossible. This project does it automatically: it works out what the artist expressed, what listeners understood, and where the two agree or differ.",
      ],
    },
    {
      heading: "Understanding Alignment Score",
      body: [
        "Most sentiment tools only tell you whether people are positive or negative. This system measures whether people understood the meaning of the song.",
        "Example: the lyrics express acceptance, but 80% of the comments talk about emotional pain and missing someone. The system scores it like this:",
      ],
      table: {
        head: ["Measure", "Result"],
        rows: [
          ["Emotion", "Aligned"],
          ["Theme", "Partially aligned"],
          ["Understanding Score", "75%"],
        ],
      },
    },
    {
      heading: "How it works",
      list: [
        "A Flask backend runs the NLP pipeline, manages the API integrations and processes analysis requests.",
        "A song is entered. Lyrics come from the Genius API and comments from the YouTube Data API.",
        "Both go through text preprocessing.",
        "SentenceTransformer (all-MiniLM-L6-v2) generates a lyrics embedding and comment embeddings.",
        "KMeans clustering (Scikit-learn) groups the comment embeddings to discover listener themes.",
        "Mistral 7B, running locally in LM Studio, interprets those themes and writes readable insight summaries.",
        "The result is the Understanding Alignment Score.",
      ],
    },
    {
      heading: "What was hard",
      list: [
        "Comparing two kinds of text. Lyrics are poetic and symbolic, built on metaphor. Comments are short and informal, and mostly emotional reactions. Keyword matching fails, so I compared meaning with semantic embeddings instead of exact words.",
        "Finding audience themes. Thousands of comments hold scattered opinions that are hard to sort by hand. Unsupervised machine learning (KMeans clustering) on the embeddings groups common emotional patterns automatically.",
        "Explaining the clusters. ML finds patterns but does not explain them to a user. In this hybrid pipeline, traditional ML finds the clusters and a local LLM turns them into readable insights.",
      ],
    },
  ],
};
