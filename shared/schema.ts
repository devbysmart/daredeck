import { z } from "zod";

export const promptTypes = ["truth", "dare"] as const;

export type PromptType = typeof promptTypes[number];

export interface Prompt {
  id: string;
  type: PromptType;
  text: string;
}

export const insertPromptSchema = z.object({
  type: z.enum(promptTypes),
  text: z.string().min(1),
});

export type InsertPrompt = z.infer<typeof insertPromptSchema>;
