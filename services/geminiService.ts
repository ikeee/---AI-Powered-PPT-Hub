
import { GoogleGenAI, Type } from "@google/genai";
import type { PPT } from '../types';

if (!process.env.API_KEY) {
    throw new Error("API_KEY environment variable not set");
}

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

const presentationSchema = {
    type: Type.OBJECT,
    properties: {
        id: { type: Type.STRING },
        title: { type: Type.STRING },
        subject: { type: Type.STRING },
        grade: { type: Type.STRING },
        keywords: { 
            type: Type.ARRAY,
            items: { type: Type.STRING }
        },
        description: { type: Type.STRING },
        uploader: { type: Type.STRING },
        uploadDate: { type: Type.STRING, description: "Date in YYYY-MM-DD format" },
    },
    required: ["id", "title", "subject", "grade", "keywords", "description", "uploader", "uploadDate"]
};

export async function searchPPTs(query: string): Promise<PPT[]> {
    const prompt = `
        You are a helpful assistant for a school's internal teaching resource platform called "智备讲堂".
        A teacher is searching for: "${query}".

        Generate a realistic list of 8 fictional PPT presentations that match this search.
        For each presentation, provide all the required fields. Make sure the content is diverse and relevant to an educational setting.
        The uploader's name should be a plausible teacher's name.

        Respond with ONLY a valid JSON array of objects that conforms to the provided schema. Do not include any other text or markdown formatting.
    `;

    try {
        const response = await ai.models.generateContent({
            model: 'gemini-2.5-flash',
            contents: prompt,
            config: {
                responseMimeType: "application/json",
                responseSchema: {
                    type: Type.ARRAY,
                    items: presentationSchema
                },
            }
        });
        
        const jsonString = response.text.trim();
        const results = JSON.parse(jsonString);
        return results as PPT[];
    } catch (error) {
        console.error("Error fetching or parsing PPTs from Gemini API:", error);
        throw new Error("Failed to get a valid response from the AI model.");
    }
}

export async function generateKeywords(title: string, description: string): Promise<string[]> {
    const prompt = `
        A teacher has provided a title and description for a new presentation.
        Title: "${title}"
        Description: "${description}"
        
        Based on this information, suggest 5 relevant and concise keywords that would be useful for searching.
        
        Respond with ONLY a valid JSON array of strings. Do not include any other text or markdown formatting.
    `;
    
    try {
        const response = await ai.models.generateContent({
            model: 'gemini-2.5-flash',
            contents: prompt,
            config: {
                responseMimeType: "application/json",
                responseSchema: {
                    type: Type.ARRAY,
                    items: {
                        type: Type.STRING
                    }
                }
            }
        });
        
        const jsonString = response.text.trim();
        const keywords = JSON.parse(jsonString);
        return keywords as string[];
    } catch (error) {
        console.error("Error generating keywords from Gemini API:", error);
        return ["AI", "suggestion", "failed"];
    }
}
