# AI Intent-Based Prompt Router

## Overview

This project implements an **intent-based AI request router** that intelligently directs user queries to specialized AI personas. Instead of relying on a single monolithic prompt, the system first classifies the user's intent and then routes the request to a focused expert prompt.

This architecture is widely used in modern AI applications because it improves response quality, reduces prompt complexity, and enables scalable multi-purpose AI systems.

The service is implemented using **Node.js** and integrates with the **Groq LLM API** for both intent classification and response generation.

---

## Key Features

* Intent classification using an LLM
* Routing system for specialized AI personas
* Structured JSON response parsing
* Robust error handling for malformed LLM responses
* JSONL request logging for observability
* Docker containerization for reproducible deployment
* Command-line interface for testing queries

---

## System Architecture

The application follows a two-step AI orchestration workflow.

1. **Intent Classification**

   * A lightweight LLM call determines the user's intent.

2. **Prompt Routing**

   * Based on the detected intent, the system selects a specialized expert prompt and generates a response.

### Workflow

```
User Message
      ↓
Intent Classifier (LLM)
      ↓
Intent + Confidence
      ↓
Router
      ↓
Expert Persona Prompt
      ↓
LLM Response Generation
      ↓
Final Response
      ↓
JSONL Logging
```

---

## Supported Intents

The classifier maps user requests into one of the following categories:

| Intent    | Description                                             |
| --------- | ------------------------------------------------------- |
| `code`    | Programming, debugging, APIs, algorithms, system design |
| `data`    | Statistics, datasets, pivot tables, averages, analysis  |
| `writing` | Writing improvement, grammar, editing text              |
| `career`  | Career advice, resumes, interviews                      |
| `unclear` | Ambiguous or unsupported requests                       |

---

## Expert Personas

The router delegates requests to specialized prompts designed for specific tasks.

### Code Expert

Provides clean, production-quality code and concise technical explanations.

### Data Analyst

Interprets datasets, explains statistical insights, and suggests visualizations.

### Writing Coach

Analyzes text quality and provides feedback on clarity, structure, and tone.

### Career Advisor

Offers actionable career guidance and asks clarifying questions before giving advice.

---

## Project Structure

```
ai-router-project
│
├── index.js              # Application entry point
├── classifier.js         # Intent classification logic
├── router.js             # Routing and response generation
├── prompts.js            # Expert system prompts
├── logger.js             # JSONL logging utility
├── route_log.jsonl       # Request log file
├── Dockerfile            # Container build instructions
├── docker-compose.yaml   # Container orchestration
├── package.json          # Project dependencies
└── .env                  # Environment variables
```

---

## Installation

Clone the repository and install dependencies.

```
npm install
```

---

## Environment Configuration

Create a `.env` file in the project root.

```
GROQ_API_KEY=your_api_key_here
```

The API key is used to authenticate requests to the Groq LLM service.

---

## Running the Application

Run the application using Node.js:

```
node index.js "How do I sort a list in Python?"
```

Example output:

```
Detected Intent: code
Confidence: 0.92

Response:
You can sort a list in Python using the sorted() function...
```

---

## Docker Deployment

This project supports containerized execution using Docker.

### Build and run the container

```
docker-compose up --build
```

### Run a custom query

```
docker-compose run ai-router node index.js "Explain this SQL query"
```

---

## Logging

Every request is recorded in `route_log.jsonl`.

Example log entry:

```
{
 "intent": "code",
 "confidence": 0.91,
 "user_message": "How do I sort a list in Python?",
 "final_response": "..."
}
```

The JSONL format ensures each request is stored as a separate record for easy analysis.

---

## Error Handling

The system gracefully handles unexpected LLM responses.

If the classifier returns malformed JSON or an invalid intent, the application defaults to:

```
{
 "intent": "unclear",
 "confidence": 0.0
}
```

This prevents runtime failures and ensures safe routing behavior.

---

## Example Test Queries

```
node index.js "how do i sort a list of objects in python?"
node index.js "what's the average of these numbers: 12,45,23,67,34"
node index.js "I'm preparing for a job interview, any tips?"
node index.js "My boss says my writing is too verbose"
node index.js "hey"
```

---

## Technologies Used

* Node.js
* Groq LLM API
* Docker
* JSON Lines Logging

---

## Future Improvements

Possible enhancements for a production system include:

* Multi-intent detection
* Confidence threshold routing
* Web API interface using Express.js
* Monitoring and metrics
* UI dashboard for query visualization

---

## Conclusion

This project demonstrates a **prompt routing architecture**, a key design pattern for modern AI applications. By combining intent classification with specialized prompts, the system produces more accurate and context-aware responses than a single monolithic AI prompt.

The architecture is modular, extensible, and suitable for real-world AI service development.
