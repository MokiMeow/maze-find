import OpenAI from "openai";
import dotenv from "dotenv";

// Load environment variables from .env file
dotenv.config();

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

export const getOpenAIResponse = async (prompt: string) => {
  const response = await openai.completions.create({
    model: "text-davinci-003",
    prompt,
    max_tokens: 150,
  });
  return response.choices[0].text.trim();
};
