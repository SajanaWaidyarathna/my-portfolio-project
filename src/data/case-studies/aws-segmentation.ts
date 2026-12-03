import type { CaseStudy } from "../types";

export const awsSegmentation: CaseStudy = {
  sections: [
    {
      heading: "Overview",
      body: [
        "An end-to-end analytics workflow for e-commerce transaction data that combines cloud data engineering with customer analytics and machine learning. Raw transactions move through a layered data lake on AWS, become customer-level features, and are grouped into customer segments with K-Means clustering.",
        "The trained model is packaged in a Docker container and deployed through Amazon ECR, AWS Lambda, and API Gateway as a serverless prediction endpoint.",
        "The AWS infrastructure and serverless API were built as part of the project. The resources were later removed to avoid ongoing credit use, so the API is not live. The source code and implementation details are in the GitHub repository.",
      ],
    },
    {
      heading: "Data lake: Bronze, Silver and Gold",
      body: [
        "The pipeline follows a Medallion Architecture, so raw records, cleaned transactions, and customer features stay separate and reusable.",
      ],
      list: [
        "Bronze (raw data): the original e-commerce transactions are stored in Amazon S3 before any transformation.",
        "Silver (clean transactions): an AWS Glue job in PySpark cleans and standardizes the transactions, handles missing customer IDs, flags canceled transactions, calculates revenue, and writes Parquet files to silver/transactions/.",
        "Gold (customer features): a second Glue job aggregates each customer's transaction history into analytical features and writes them to gold/customer_features/.",
        "Amazon Athena queries the transformed datasets with SQL for exploration and downstream machine learning.",
      ],
    },
    {
      heading: "Customer features",
      body: [
        "The Gold layer turns transaction-level records into one row per customer, covering recency, frequency, monetary, product, cancellation, and return behavior:",
      ],
      table: {
        head: ["Feature", "Column", "Meaning"],
        rows: [
          ["Recency", "recency_days", "Days since the customer's most recent transaction"],
          ["Frequency", "frequency", "Customer transaction frequency"],
          ["Monetary value", "monetary_value", "Total customer spending"],
          ["Average order value", "average_order_value", "Average value per order"],
          ["Purchase volume", "total_items", "Total items purchased"],
          ["Product diversity", "unique_products", "Number of distinct products purchased"],
          ["Canceled transactions", "cancelled_transactions", "Count of canceled transactions"],
          ["Return rate", "return_rate", "Customer return rate"],
          ["Geography", "country", "Customer's country"],
        ],
      },
    },
    {
      heading: "Segmentation model",
      body: [
        "Scikit-learn prepares the features, with StandardScaler in the preparation step, and applies K-Means clustering.",
        "The trained model and supporting artifacts are serialized with Joblib and stored in Amazon S3 for the inference application.",
      ],
      list: [
        "K-Means groups customers by similarity in their behavioral features.",
        "PCA projects the feature data into a lower-dimensional space to visualize the clusters.",
        "Silhouette analysis measures how well each customer fits its assigned cluster compared with other clusters.",
      ],
    },
    {
      heading: "Serverless deployment",
      body: [
        "To use the model outside the training environment, the inference application runs behind a POST /predict endpoint.",
      ],
      list: [
        "Docker packages the inference application and its dependencies into one container image.",
        "Amazon Elastic Container Registry (ECR) stores the image used by the inference function.",
        "AWS Lambda runs the inference application without a dedicated server.",
        "API Gateway provides the HTTP interface for sending customer feature data to the endpoint.",
        "IAM and CloudWatch handle AWS permissions and operational logging and monitoring.",
      ],
    },
  ],
};
