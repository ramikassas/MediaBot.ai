import { ImageSize } from "../types";

// Simulation helpers
const delay = (ms: number) => new Promise(resolve => setTimeout(resolve, ms));

export const generateStandardChat = async (prompt: string): Promise<string> => {
  await delay(1500);
  return "This is a simulated response from MediaBot.ai. In a production environment, this would connect to a large language model to generate human-like text based on your input: \"" + prompt + "\"";
};

export const generateThinkingChat = async (prompt: string): Promise<string> => {
  await delay(2500);
  return "Analysis complete. MediaBot.ai has processed the logic for: \"" + prompt + "\".\n\n1. Concept Identified\n2. Strategy Formulated\n3. Output Generated.\n\n(This is a demonstration of the domain's potential for hosting advanced reasoning models.)";
};

export const generateSearchChat = async (prompt: string): Promise<{ text: string, sources: {title: string, uri: string}[] }> => {
  await delay(2000);
  return {
    text: "MediaBot.ai has retrieved the latest data regarding \"" + prompt + "\". The platform is capable of integrating real-time web grounding for up-to-the-minute accuracy.",
    sources: [
      { title: "Global Media Trends Report 2025", uri: "https://example.com/report" },
      { title: "AI Automation Daily", uri: "https://example.com/news" }
    ]
  };
};

export const generateImage = async (prompt: string, size: ImageSize): Promise<string | null> => {
  await delay(3000);
  // Return a high-quality placeholder image that fits the "AI" theme
  return "https://images.unsplash.com/photo-1620712943543-bcc4688e7485?q=80&w=1000&auto=format&fit=crop"; 
};

export const generateVideo = async (prompt: string, aspectRatio: '16:9' | '9:16' = '16:9'): Promise<string | null> => {
  await delay(4000);
  // Return a placeholder video URL (sample mp4)
  return "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerJoyrides.mp4";
};

export const generateSpeech = async (text: string): Promise<ArrayBuffer | null> => {
  await delay(1500);
  // Return null to signify simulation (UI will handle the "playing" state visually)
  return new ArrayBuffer(0);
};

// New Simulations for added demos
export const generateAdCreative = async (brand: string): Promise<{ headline: string, copy: string }> => {
  await delay(2000);
  return {
    headline: `Experience the Future with ${brand}`,
    copy: "Unlock the power of automated media. MediaBot.ai scales your brand's voice instantly. Click here to learn more."
  };
};

export const generateNewsArticle = async (topic: string): Promise<string> => {
  await delay(1800);
  return `BREAKING: ${topic} dominates headlines today.\n\nOur AI systems have detected a significant surge in engagement regarding this topic. MediaBot.ai autonomously aggregates, verifies, and publishes this content in real-time, demonstrating the power of automated journalism.`;
};
