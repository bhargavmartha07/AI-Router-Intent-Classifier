require("dotenv").config();
const Groq = require("groq-sdk");
const prompts = require("./prompts");

const groq = new Groq({
  apiKey: process.env.GROQ_API_KEY
});

async function route_and_respond(message, intentData) {

  const intent = intentData.intent;
  const validIntents = ["code", "data", "writing", "career"];

  if (!validIntents.includes(intent)) {
    return "I'm not sure what you need help with. Are you asking about coding, data analysis, writing improvement, or career advice?";
  }
  // Handle unclear intent
  if (intent === "unclear") {
    return "I'm not sure what you need help with. Are you asking about coding, data analysis, writing improvement, or career advice?";
  }

  // Get the correct expert prompt
  const systemPrompt = prompts[intent];

  try {

    const response = await groq.chat.completions.create({
      model: "llama-3.1-8b-instant",
      temperature: 0.4,
      messages: [
        { role: "system", content: systemPrompt },
        { role: "user", content: message }
      ]
    });

    const finalResponse = response.choices[0].message.content.trim();

    return finalResponse;

  } catch (error) {

    console.error("Routing error:", error);

    return "An error occurred while generating the response.";
  }
}

module.exports = route_and_respond;