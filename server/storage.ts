import { type Prompt, type InsertPrompt, type PromptType } from "@shared/schema";
import { randomUUID } from "crypto";

export interface IStorage {
  getRandomPrompt(type: PromptType): Promise<Prompt | undefined>;
  getAllPrompts(): Promise<Prompt[]>;
  createPrompt(prompt: InsertPrompt): Promise<Prompt>;
}

export class MemStorage implements IStorage {
  private prompts: Map<string, Prompt>;

  constructor() {
    this.prompts = new Map();
    this.seedPrompts();
  }

  private seedPrompts() {
    const truthPrompts = [
      "What's the most embarrassing thing you've done in front of a crush?",
      "Have you ever lied to get out of a bad date?",
      "What's your biggest fear that nobody knows about?",
      "What's the most childish thing you still do?",
      "Have you ever stalked someone on social media?",
      "What's a secret you've never told your best friend?",
      "What's the worst gift you've ever received?",
      "Have you ever had a crush on a friend's partner?",
      "What's something you've done that you'd never tell your parents?",
      "What's your most embarrassing nickname?",
      "Have you ever pretended to be sick to avoid someone?",
      "What's the strangest dream you've ever had?",
      "Have you ever been caught doing something you shouldn't?",
      "What's your guilty pleasure TV show or movie?",
      "Have you ever ghosted someone? Why?",
    ];

    const darePrompts = [
      "Do your best impression of someone in the room",
      "Dance with no music for one minute",
      "Let someone else post a status on your social media",
      "Speak in an accent for the next 3 rounds",
      "Do 20 pushups right now",
      "Send a text to your crush (or last contact)",
      "Eat a spoonful of a condiment of the group's choosing",
      "Do your best runway model walk across the room",
      "Let the group give you a new hairstyle",
      "Sing everything you say for the next 10 minutes",
      "Post an embarrassing selfie on your story",
      "Call a random contact and sing them Happy Birthday",
      "Do the worm dance move",
      "Let someone tickle you for 30 seconds",
      "Trade clothes with someone for the next round",
    ];

    truthPrompts.forEach(text => {
      const id = randomUUID();
      this.prompts.set(id, { id, type: "truth", text });
    });

    darePrompts.forEach(text => {
      const id = randomUUID();
      this.prompts.set(id, { id, type: "dare", text });
    });
  }

  async getRandomPrompt(type: PromptType): Promise<Prompt | undefined> {
    const promptsOfType = Array.from(this.prompts.values()).filter(
      (prompt) => prompt.type === type
    );
    
    if (promptsOfType.length === 0) {
      return undefined;
    }
    
    const randomIndex = Math.floor(Math.random() * promptsOfType.length);
    return promptsOfType[randomIndex];
  }

  async getAllPrompts(): Promise<Prompt[]> {
    return Array.from(this.prompts.values());
  }

  async createPrompt(insertPrompt: InsertPrompt): Promise<Prompt> {
    const id = randomUUID();
    const prompt: Prompt = { ...insertPrompt, id };
    this.prompts.set(id, prompt);
    return prompt;
  }
}

export const storage = new MemStorage();
