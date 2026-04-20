import { GoogleGenerativeAI } from "@google/generative-ai";

interface KnowledgeBase {
    id?: string;
    content?: string;
    data?: any;
}

export class ExpertEngine {
    private genAI: GoogleGenerativeAI | null = null;
    private knowledge: KnowledgeBase | null = null;

    constructor() {
        const key = import.meta.env.VITE_GEMINI_API_KEY;
        if (key) {
            this.genAI = new GoogleGenerativeAI(key);
        }
    }

    public async initialize(key: string, knowledge: KnowledgeBase) {
        if (!this.genAI && key) {
            this.genAI = new GoogleGenerativeAI(key);
        }
        this.knowledge = knowledge;
        console.log("✅ Expert Engine connected using Gemini 3.");
    }

    public async ask(question: string) {
        if (!this.genAI) return "Error: Gemini API not initialized.";
        if (!this.knowledge) return "Error: No knowledge base loaded.";

        try {
            // UPDATED: Switching to the gemini-3-flash-preview model
            const model = this.genAI.getGenerativeModel({ model: "gemini-3-flash-preview" });
            
            const prompt = `
                Context: ${this.knowledge.content}
                Question: ${question}
                Answer based strictly on the context provided.
            `;

            const result = await model.generateContent(prompt);
            return result.response.text();
        } catch (error: any) {
            console.error("Engine Error:", error.message);
            
            if (error.message.includes("429")) {
                return "⚠️ System Overloaded: You've hit the Gemini rate limit. Please wait about 60 seconds before trying again.";
            }
            if (error.message.includes("503")) {
                return "⚠️ Service Temporarily Unavailable: Google's servers are busy. Try again in a moment.";
            }
            
            return `Expert Engine Error: ${error.message}`;
        }
    }
}

export const queryExpert = async (question: string) => {
    const engine = new ExpertEngine();
    return await engine.ask(question);
};