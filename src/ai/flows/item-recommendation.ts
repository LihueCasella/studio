'use server';

/**
 * @fileOverview This file implements the AI-powered item recommendation flow.
 *
 * - recommendItem - A function that suggests the next best item to craft or enchant.
 * - ItemRecommendationInput - The input type for the recommendItem function.
 * - ItemRecommendationOutput - The return type for the recommendItem function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const ItemRecommendationInputSchema = z.object({
  userEquipment: z
    .record(z.string(), z.any())
    .describe('A map of the user equipment, including item IDs and properties.'),
  userSkills: z.array(z.string()).describe('An array of the user skills.'),
  availableResources: z
    .record(z.string(), z.number())
    .describe('A map of available resources and their quantities.'),
});
export type ItemRecommendationInput = z.infer<typeof ItemRecommendationInputSchema>;

const ItemRecommendationOutputSchema = z.object({
  recommendation: z
    .string()
    .describe('The recommended item to craft or enchant and why.'),
  reasoning: z
    .string()
    .describe('The AI reasoning behind the item recommendation.'),
});
export type ItemRecommendationOutput = z.infer<typeof ItemRecommendationOutputSchema>;

export async function recommendItem(input: ItemRecommendationInput): Promise<ItemRecommendationOutput> {
  return recommendItemFlow(input);
}

const recommendItemPrompt = ai.definePrompt({
  name: 'recommendItemPrompt',
  input: {schema: ItemRecommendationInputSchema},
  output: {schema: ItemRecommendationOutputSchema},
  prompt: `You are an AI assistant that recommends the next best item for a player to craft or enchant in an RPG game.

  Consider the player's current equipment, skills, and available resources to provide the most optimal recommendation.
  Explain your reasoning behind the recommendation.

  Current Equipment: {{userEquipment}}
  Skills: {{#if userSkills}}
  {{#each userSkills}}- {{{this}}}
  {{/each}}
  {{else}}No skills listed.{{/if}}
  Available Resources: {{availableResources}}

  Recommendation:`,
});

const recommendItemFlow = ai.defineFlow(
  {
    name: 'recommendItemFlow',
    inputSchema: ItemRecommendationInputSchema,
    outputSchema: ItemRecommendationOutputSchema,
  },
  async input => {
    const {output} = await recommendItemPrompt(input);
    return output!;
  }
);
