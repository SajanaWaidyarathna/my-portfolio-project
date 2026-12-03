import type { CaseStudy } from "../types";

export const aquaguard: CaseStudy = {
  sections: [
    {
      heading: "Overview",
      body: [
        "AquaGuard is a predictive IoT system for aquariums. It reads water quality, predicts fish stress risk and recommends action before the fish become stressed.",
        "ESP32 devices measure temperature, pH, turbidity, Total Dissolved Solids (TDS) and light intensity in real time. A cloud analytics pipeline processes the readings, and a dashboard shows historical trends, predictions and recommendations.",
      ],
    },
    {
      heading: "The problem",
      body: [
        "Aquarium care usually depends on manual observation, so problems surface late: once the water is visibly polluted or the fish show stress. Routine pH and temperature checks are slow and inconsistent.",
        "Raw values do not help much either. An owner who sees a pH of 6.8 needs to know whether the fish are at risk and what to do. AquaGuard turns readings into early warnings and recommendations.",
      ],
    },
    {
      heading: "How it works",
      body: [
        "Sensor data travels from the tank over a REST API to the backend, which runs data processing and ML analytics in parallel before storing results for the dashboard.",
      ],
      table: {
        head: ["Layer", "Role"],
        rows: [
          ["IoT hardware", "ESP32 edge devices collect sensor data (pH, TDS, turbidity, temperature) and send it to the cloud."],
          ["Backend", "FastAPI serves REST endpoints, processes telemetry and coordinates analytics."],
          ["Frontend", "React.js dashboard with visualizations, predictive alerts, live status and fish health insights."],
          ["Data and ML", "MongoDB stores historical telemetry. ML models find stress patterns and estimate risk probability."],
        ],
      },
    },
    {
      heading: "What it does",
      list: [
        "Hybrid risk assessment: rule-based logic flags known dangers (if temperature is above optimal and pH changes rapidly, risk goes up), while an ML model learns environmental patterns to predict future stress.",
        "Early warnings: it analyzes historical patterns to predict issues before they occur. At 30°C with pH dropping, it flags a high stress probability within the next 30 minutes.",
        "AI assistant: asked why stress is high, it explains, for example, that temperature passed the recommended range while turbidity rose, and suggests checking filtration.",
      ],
    },
    {
      heading: "What was hard",
      list: [
        "Noisy data: sensor readings are continuous and often noisy. A preprocessing pipeline cleans, normalizes and turns them into features for analytics.",
        "Fish stress has no single threshold. It depends on how conditions interact, which is why single-parameter alerts gave way to the hybrid model.",
        "Users cannot read raw ML probabilities, so each prediction appears as a risk score, a root cause and a recommended action.",
      ],
    },
  ],
};
