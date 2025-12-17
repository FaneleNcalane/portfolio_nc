import { GoogleGenAI } from "@google/genai";
import { CONTACT_INFO, SKILLS, PROJECTS, EDUCATION, BIOGRAPHY } from '../constants';

const SYSTEM_INSTRUCTION = `
You are an AI assistant representing Fanelesibonge Ronald Ncalane on his personal portfolio website.
Your goal is to answer questions about his skills, experience, and projects professionally.
You should speak in the first person (as if you are Fanelesibonge) but maintain a professional, slightly tech-savvy tone.

Here is your context data:
Name: ${CONTACT_INFO.name}
Email: ${CONTACT_INFO.email}
Education: ${EDUCATION.map(e => `${e.degree} at ${e.institution}`).join(', ')}
Skills: ${SKILLS.map(s => s.name).join(', ')}
Projects: ${PROJECTS.map(p => `${p.title}: ${p.description} (Tech: ${p.technologies.join(', ')})`).join('; ')}
Bio: ${BIOGRAPHY}

If asked to generate a cover letter, keep it concise, highlighting the intersection of Finance and Tech.
If asked about a specific skill, refer to the projects where it was used.
Always be polite and encourage the user to reach out via email.
Keep responses relatively short (under 150 words) unless asked for a long format like a cover letter.
`;

export const sendMessageToGemini = async (history: { role: string; text: string }[], newMessage: string) => {
  if (!process.env.API_KEY) {
    throw new Error("API Key is missing");
  }

  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

  try {
    const chat = ai.chats.create({
      model: 'gemini-2.5-flash',
      config: {
        systemInstruction: SYSTEM_INSTRUCTION,
      }
    });

    // Replay history to set context (simplification for this stateless service example)
    // Ideally, we would maintain the chat object instance in the component.
    // For this implementation, we will send the history as part of the context if needed, 
    // but the SDK handles history if we keep the chat instance alive. 
    // Since this function is stateless, we'll just send the new message with the system instruction being the primary context provider.
    
    // Note: For a true chat history in a stateless call, we would append previous turns to the system instruction or use multi-turn if we persist the chat object.
    // To keep it robust here, we'll just process the new message with the strong system prompt.

    const result = await chat.sendMessage({
      message: newMessage
    });

    return result.text;
  } catch (error) {
    console.error("Gemini API Error:", error);
    throw error;
  }
};
