import { GoogleGenAI, Type } from "@google/genai";
import { ProfileData } from '../types';

const apiKey = process.env.API_KEY || '';
const ai = new GoogleGenAI({ apiKey });

export const generateProfileFromText = async (text: string): Promise<ProfileData> => {
  if (!apiKey) {
    throw new Error("API Key is missing. Please check your environment configuration.");
  }

  const model = "gemini-2.5-flash";
  const systemInstruction = `
    You are an expert resume and LinkedIn profile parser. 
    Your goal is to extract structured portfolio data from the provided raw text (which might be a resume, LinkedIn "About" section, or a list of experiences).
    Return the data strictly in the JSON format defined by the schema.
    Ensure 'experience' and 'projects' arrays are populated if data is available. 
    If specific details are missing, infer reasonable defaults based on the context or leave them as generic placeholders, but do not leave fields null if possible.
    The 'id' fields should be unique strings.
  `;

  try {
    const response = await ai.models.generateContent({
      model,
      contents: `Here is the raw profile text:\n\n${text}`,
      config: {
        systemInstruction,
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            name: { type: Type.STRING },
            title: { type: Type.STRING },
            tagline: { type: Type.STRING },
            about: { type: Type.STRING },
            location: { type: Type.STRING },
            socials: {
              type: Type.OBJECT,
              properties: {
                linkedin: { type: Type.STRING, nullable: true },
                github: { type: Type.STRING, nullable: true },
                twitter: { type: Type.STRING, nullable: true },
                email: { type: Type.STRING, nullable: true },
              }
            },
            skills: {
              type: Type.ARRAY,
              items: { type: Type.STRING }
            },
            experience: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  id: { type: Type.STRING },
                  role: { type: Type.STRING },
                  company: { type: Type.STRING },
                  period: { type: Type.STRING },
                  description: { type: Type.STRING },
                  skills: { type: Type.ARRAY, items: { type: Type.STRING } }
                }
              }
            },
            projects: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  id: { type: Type.STRING },
                  title: { type: Type.STRING },
                  description: { type: Type.STRING },
                  techStack: { type: Type.ARRAY, items: { type: Type.STRING } },
                  link: { type: Type.STRING, nullable: true },
                  github: { type: Type.STRING, nullable: true }
                }
              }
            }
          },
          required: ["name", "title", "about", "skills", "experience", "projects"]
        }
      }
    });

    const jsonText = response.text;
    if (!jsonText) {
        throw new Error("No data returned from Gemini");
    }
    const data = JSON.parse(jsonText) as ProfileData;
    return data;
  } catch (error) {
    console.error("Error generating profile:", error);
    throw error;
  }
};