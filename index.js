const classifyIntent = require("./classifier");
const routeAndRespond = require("./router");
const logRoute = require("./logger");

async function runRouter() {

  const userMessage = process.argv.slice(2).join(" ");

  if (!userMessage) {
    console.log("Please provide a message.");
    return;
  }

  // Step 1: classify intent
  const intentData = await classifyIntent(userMessage);

  // Step 2: route and generate response
  const finalResponse = await routeAndRespond(userMessage, intentData);

  // Step 3: log the result
  logRoute(
    intentData.intent,
    intentData.confidence,
    userMessage,
    finalResponse
  );

  // Step 4: display output
  console.log("\nDetected Intent:", intentData.intent);
  console.log("Confidence:", intentData.confidence);
  console.log("\nResponse:\n");
  console.log(finalResponse);

}

runRouter();