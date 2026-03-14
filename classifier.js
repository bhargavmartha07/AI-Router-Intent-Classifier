require("dotenv").config();
const Groq = require("groq-sdk");

const groq = new Groq({
  apiKey: process.env.GROQ_API_KEY
});

async function classify_intent(message) {
  const classifierPrompt = `
  Your task is to classify the user's intent.

  Choose ONLY one label from the following categories:

  code → programming, debugging, software development, APIs, databases, algorithms

  data → statistics, datasets, averages, charts, spreadsheets, pivot tables

  writing → improving writing quality, grammar correction, editing existing text

  career → job advice, interviews, resumes, career planning

  unclear → greetings, creative writing requests (poems, stories, essays), or messages that do not match the above categories

  Respond ONLY with JSON:

  {
  "intent": "label",
  "confidence": number_between_0_and_1
  }

  Do not invent new labels.
  Do not include explanations.
`;

  try {
    const response = await groq.chat.completions.create({
      model: "llama-3.1-8b-instant",
      temperature: 0,
      messages: [
        { role: "system", content: classifierPrompt },
        { role: "user", content: message }
      ]
    });

    const raw = response.choices[0].message.content.trim();
const parsed = JSON.parse(raw);

let intent = parsed.intent.toLowerCase();

if (intent === "programming" || intent === "software" || intent === "development") {
  intent = "code";
}

const validIntents = ["code", "data", "writing", "career", "unclear"];

if (!validIntents.includes(intent)) {
  intent = "unclear";
}

return {
  intent: intent,
  confidence: Math.min(parsed.confidence, 0.99)
};

  } catch (error) {

    console.error("Classifier error:", error);

    return {
      intent: "unclear",
      confidence: 0.0
    };
  }
}

module.exports = classify_intent;