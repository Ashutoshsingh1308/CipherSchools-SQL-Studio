# SQL Learning Platform

A browser-based SQL learning tool for practicing queries against pre-configured assignments with real-time execution and intelligent hints.

## Prerequisites

Before running the project, ensure you have the following:
*   A modern web browser (Chrome, Firefox, or Edge).
*   A local development server (e.g., VS Code Live Server, `npx serve`, or similar).
*   A Google Gemini API Key (required for the hint system).

## Installation and Setup

1.  **Clone or download** the project files to your local machine.
2.  **Navigate** to the project root directory.
3.  Ensure your environment is ready to serve static files.

## Environment Configuration

The application requires an API key for the Gemini AI features. 
1.  The app expects the key in the execution context as `process.env.API_KEY`.
2.  In a local development environment, if you are using a tool like Vite or a custom bundler, ensure the key is injected.
3.  If running purely as a static folder, ensure the variable is accessible to the browser scripts.

## Running the App

To run the application locally:

### Option 1: Using VS Code Live Server
1.  Open the project folder in VS Code.
2.  Right-click `index.html`.
3.  Select **"Open with Live Server"**.

### Option 2: Using Node.js (Serve)
1.  Open your terminal in the project root.
2.  Run the following command:
    ```bash
    npx serve .
    ```
3.  Open the provided URL (usually `http://localhost:3000`) in your browser.

## Project Structure

*   `index.html`: Main entry point.
*   `App.tsx`: Main application component and routing.
*   `constants.tsx`: Assignment definitions and sample data.
*   `services/`: contains `sqlService.ts` for query simulation and `geminiService.ts` for AI hints.
*   `components/`: Reusable UI components like the editor and result viewer.

## Features

*   **Assignment Dashboard**: View and select SQL challenges by difficulty.
*   **Interactive SQL Editor**: Write queries with immediate feedback.
*   **Mock Database Engine**: Simulates PostgreSQL execution in the browser.
*   **AI Hints**: Integrated Gemini API to provide guidance without revealing full solutions.
*   **Progress Tracking**: Saves your query attempts and completion status in local storage.