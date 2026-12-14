import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({
    apiKey: import.meta.env.VITE_GEMINI_API_KEY
});

export async function gemapi() {
    const interaction = await ai.interactions.create({
        model: "gemini-3.5-flash-lite",
        input: "Shortest route from empire state building to a grocery store",
    });

    return interaction.output_text;
}