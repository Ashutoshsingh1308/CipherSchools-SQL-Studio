
import { GoogleGenAI } from "@google/genai";
import { Assignment } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || '' });

export const getSqlHint = async (assignment: Assignment, currentQuery: string): Promise<string> => {
  try {
    const prompt = `
      You are an expert SQL tutor for CipherSQLStudio.
      Assignment Question: "${assignment.question}"
      Schema Provided: ${JSON.stringify(assignment.sampleTables.map(t => ({ name: t.tableName, columns: t.columns })))}
      The user's current query: "${currentQuery}"

      CRITICAL RULES:
      1. Provide a HELPFUL HINT, NOT the full solution.
      2. If the user's query is empty, guide them on where to start (e.g., which table to SELECT from).
      3. If they have a syntax error, point out the general area of the error.
      4. If they are missing a logical part (like a JOIN or a WHERE clause), explain why they need it without giving the exact syntax.
      5. Keep the hint concise and encouraging.
      6. Do NOT provide code blocks unless it's a very generic example of a SQL clause.
    `;

    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: prompt,
      config: {
        temperature: 0.7,
        topP: 0.9,
      }
    });

    return response.text || "I'm having trouble thinking of a hint right now. Try checking your syntax or schema again!";
  } catch (error) {
    console.error("Gemini Hint Error:", error);
    return "The AI tutor is currently offline. Please check your SQL logic manually!";
  }
};
