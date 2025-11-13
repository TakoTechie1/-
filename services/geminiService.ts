import { GoogleGenAI, Chat, Type } from "@google/genai";
import { PRESENTATION_CONTENT } from '../constants';
import type { QuizQuestion, Flashcard } from '../types';

// Ensure the API_KEY is available. In a real app, this would be handled more securely.
if (!process.env.API_KEY) {
    // This is a placeholder for development. The environment variable should be set in the deployment environment.
    console.warn("API_KEY environment variable not set. Using a placeholder.");
}

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY! });

const modelConfig = {
    model: 'gemini-2.5-flash',
};

export const createChatSession = (): Chat => {
    const systemInstruction = `You are a helpful and friendly assistant specializing in humanoid robots. Your knowledge is strictly limited to the following information provided below. Do not answer any questions outside of this context. If a user asks something you don't know from this text, politely state that the information is not in your knowledge base. Answer in the same language as the user's question. Here is your knowledge base: \n\n${PRESENTATION_CONTENT}`;

    return ai.chats.create({
        ...modelConfig,
        config: {
            systemInstruction,
        }
    });
};

export const generateFlashcardData = async (): Promise<Flashcard[]> => {
    try {
        const prompt = `Based on the following text about humanoid robots, create a set of 8 flashcards with a 'term' and a 'definition'. The term should be a key concept and the definition a concise explanation. Format the output as a JSON array. \n\n${PRESENTATION_CONTENT}`;

        const response = await ai.models.generateContent({
            ...modelConfig,
            contents: prompt,
            config: {
                responseMimeType: "application/json",
                responseSchema: {
                    type: Type.ARRAY,
                    items: {
                        type: Type.OBJECT,
                        properties: {
                            id: { type: Type.INTEGER },
                            term: { type: Type.STRING },
                            definition: { type: Type.STRING },
                        },
                        required: ["id", "term", "definition"],
                    },
                },
            },
        });

        // Fix: Added .trim() to prevent JSON parsing errors from whitespace.
        const jsonString = response.text.trim();
        const data = JSON.parse(jsonString);
        return data.map((item: any, index: number) => ({ ...item, id: index }));

    } catch (error) {
        console.error("Error generating flashcard data:", error);
        throw new Error("Failed to generate flashcards from AI. Please try again later.");
    }
};


export const generateQuizData = async (): Promise<QuizQuestion[]> => {
    try {
        const prompt = `Based on the following text about humanoid robots, create a quiz with 5 multiple-choice questions. Each question should have 4 options and one correct answer. Format the output as a JSON array. Ensure the correctAnswer is one of the strings in the options array. \n\n${PRESENTATION_CONTENT}`;

        const response = await ai.models.generateContent({
            ...modelConfig,
            contents: prompt,
            config: {
                responseMimeType: "application/json",
                responseSchema: {
                    type: Type.ARRAY,
                    items: {
                        type: Type.OBJECT,
                        properties: {
                            id: { type: Type.INTEGER },
                            question: { type: Type.STRING },
                            options: {
                                type: Type.ARRAY,
                                items: { type: Type.STRING }
                            },
                            correctAnswer: { type: Type.STRING }
                        },
                        required: ["id", "question", "options", "correctAnswer"],
                    },
                },
            },
        });
        // Fix: Added .trim() to prevent JSON parsing errors from whitespace.
        const jsonString = response.text.trim();
        const data = JSON.parse(jsonString);
        return data.map((item: any, index: number) => ({ ...item, id: index }));
    } catch (error) {
        console.error("Error generating quiz data:", error);
        throw new Error("Failed to generate quiz from AI. Please try again later.");
    }
};