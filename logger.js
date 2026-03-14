const fs = require("fs");

function logRoute(intent, confidence, userMessage, finalResponse) {

  const logEntry = {
    intent: intent,
    confidence: confidence,
    user_message: userMessage,
    final_response: finalResponse
  };

  const logLine = JSON.stringify(logEntry) + "\n";

  fs.appendFileSync("route_log.jsonl", logLine);
}

module.exports = logRoute;