

import OpenAI from "openai";

const openai = new OpenAI({
  apiKey: process.env.GEMINI_API_KEY, // ✅ Use Gemini API key
  baseURL: "https://generativelanguage.googleapis.com/v1beta/openai/", // ✅ Gemini endpoint
});

export async function POST(request) {
  try {
    const { message } = await request.json();

    const completions = await openai.chat.completions.create({
      model: "gemini-2.0-flash", // ✅ Gemini model instead of GPT
      messages: [{ role: "user", content: message }],
    });

    return Response.json({
      response: completions.choices[0].message.content,
    });
  } catch (error) {
    return Response.json(
      {
        error: "Failed to process request",
        details: error.message, // optional: to debug
      },
      { status: 500 }
    );
  }
}
