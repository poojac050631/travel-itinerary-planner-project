import { GoogleGenerativeAI } from "@google/generative-ai";

// Get API key from .env file
const API_KEY = import.meta.env.VITE_GEMINI_API_KEY;

// Initialize AI
const genAI = new GoogleGenerativeAI(API_KEY);

// Main function to generate trip
export async function generateTrip(destination, days, budget, people) {
  try {
    if (!API_KEY) {
      throw new Error("Missing API Key in .env file");
    }

    const model = genAI.getGenerativeModel({
      model: "gemini-1.5-flash",
    });

    const prompt = `
You are a professional travel planner AI.

Create a detailed travel itinerary.

Destination: ${destination}
Days: ${days}
Budget: ${budget}
Number of People: ${people}

Include:
- Day-wise itinerary
- Tourist attractions
- Food recommendations
- Travel tips
- Budget breakdown

Make it well structured and easy to read.
`;

    const result = await model.generateContent(prompt);
    const response = await result.response;
    const text = response.text();

    return text;

  } catch (error) {
    console.error("AI Error:", error);
    return "Failed to generate trip. Please try again.";
  }
}