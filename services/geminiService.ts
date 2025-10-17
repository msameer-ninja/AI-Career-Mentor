
import { GoogleGenAI, Chat, Type } from "@google/genai";
import { GoalStep } from '../types';

if (!process.env.API_KEY) {
    throw new Error("API_KEY environment variable not set");
}

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const getResumeFeedback = async (resume: string, jobDesc: string): Promise<string> => {
    const prompt = `Act as a professional career coach and recruiter. Analyze the following resume in the context of the provided job description.

**Job Description:**
\`\`\`
${jobDesc}
\`\`\`

**Resume:**
\`\`\`
${resume}
\`\`\`

Provide detailed, constructive feedback. Structure your response in markdown format with the following sections:
- **Overall Summary:** A brief overview of the candidate's fit for the role.
- **Strengths:** Key areas where the resume aligns well with the job description.
- **Areas for Improvement:** Specific, actionable suggestions to improve the resume's impact.
- **Tailoring Suggestions:** Concrete examples of how to better tailor the resume to this specific job.`;

    try {
        const response = await ai.models.generateContent({
            model: 'gemini-2.5-pro',
            contents: prompt,
        });
        return response.text;
    } catch (error) {
        console.error("Error getting resume feedback:", error);
        return "Sorry, I encountered an error while analyzing the resume. Please try again.";
    }
};

export const getSkillRecommendations = async (currentRole: string, desiredRole: string, skills: string): Promise<string> => {
    const prompt = `I am a ${currentRole} with the following skills: ${skills}. My goal is to become a ${desiredRole}.
    
    Please act as a career mentor and create a personalized learning plan. Identify the key skill gaps and recommend a learning path.
    
    Structure your response in markdown format:
    - **Top 5 Priority Skills:** List the most important skills to learn for this transition.
    - **Learning Resources:** For each skill, suggest 1-2 high-quality online resources (e.g., specific courses on Coursera, Udemy, free tutorials, or documentation).
    - **Project Idea:** Suggest a small project that would help solidify these new skills and enhance a portfolio.`;
    
    try {
        const response = await ai.models.generateContent({
            model: 'gemini-2.5-flash',
            contents: prompt,
        });
        return response.text;
    } catch (error) {
        console.error("Error getting skill recommendations:", error);
        return "Sorry, I encountered an error while generating skill recommendations.";
    }
};

export const getGoalPlan = async (goal: string): Promise<GoalStep[]> => {
    const prompt = `My long-term career goal is to "${goal}". Break this down into a 5-step actionable plan with milestones for each step.`;

    try {
        const response = await ai.models.generateContent({
            model: "gemini-2.5-flash",
            contents: prompt,
            config: {
                responseMimeType: "application/json",
                responseSchema: {
                    type: Type.OBJECT,
                    properties: {
                        steps: {
                            type: Type.ARRAY,
                            items: {
                                type: Type.OBJECT,
                                properties: {
                                    title: { type: Type.STRING },
                                    description: { type: Type.STRING },
                                    milestone: { type: Type.STRING },
                                },
                                required: ["title", "description", "milestone"],
                            },
                        },
                    },
                    required: ["steps"],
                },
            },
        });

        const data = JSON.parse(response.text);
        return data.steps as GoalStep[];

    } catch (error) {
        console.error("Error getting goal plan:", error);
        throw new Error("Failed to generate a career plan. Please check your goal and try again.");
    }
};


export const createChat = (systemInstruction: string): Chat => {
    return ai.chats.create({
        model: 'gemini-2.5-flash',
        config: {
            systemInstruction,
        },
    });
};
