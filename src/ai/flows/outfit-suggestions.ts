'use server';

/**
 * @fileOverview An AI agent that provides outfit suggestions based on a user's selected clothing item.
 *
 * - getOutfitSuggestions - A function that takes a clothing item description and returns a list of suggested complementary items.
 * - OutfitSuggestionsInput - The input type for the getOutfitSuggestions function.
 * - OutfitSuggestionsOutput - The return type for the getOutfitSuggestions function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const OutfitSuggestionsInputSchema = z.object({
  clothingItemDescription: z
    .string()
    .describe('The description of the clothing item for which to find suggestions.'),
  availableItems: z.array(z.object({
    name: z.string(),
    description: z.string(),
    imageUrl: z.string().describe("A URL of the product image. Must be a data URI that must include a MIME type and use Base64 encoding. Expected format: 'data:<mimetype>;base64,<encoded_data>'."),
  })).describe('A list of available clothing items with their descriptions and image URLs.'),
});
export type OutfitSuggestionsInput = z.infer<typeof OutfitSuggestionsInputSchema>;

const OutfitSuggestionsOutputSchema = z.object({
  suggestions: z.array(z.object({
    name: z.string(),
    description: z.string(),
    imageUrl: z.string().describe("A URL of the suggested product image. Must be a data URI that must include a MIME type and use Base64 encoding. Expected format: 'data:<mimetype>;base64,<encoded_data>'."),
  })).describe('A list of suggested clothing items that complement the input item.'),
});
export type OutfitSuggestionsOutput = z.infer<typeof OutfitSuggestionsOutputSchema>;

export async function getOutfitSuggestions(input: OutfitSuggestionsInput): Promise<OutfitSuggestionsOutput> {
  return outfitSuggestionsFlow(input);
}

const prompt = ai.definePrompt({
  name: 'outfitSuggestionsPrompt',
  input: {schema: OutfitSuggestionsInputSchema},
  output: {schema: OutfitSuggestionsOutputSchema},
  prompt: `You are a personal stylist helping users find complementary clothing items.

  The user has selected the following item:
  Description: {{{clothingItemDescription}}}

  Given the following available items:
  {{#each availableItems}}
  - Name: {{this.name}}, Description: {{this.description}} {{media url=this.imageUrl}}
  {{/each}}

  Suggest a list of clothing items that would create a complete outfit with the user's selected item. Only suggest available items.
  Return the suggestions in JSON format.
  Ensure the image urls are preserved in the output.
  `,
});

const outfitSuggestionsFlow = ai.defineFlow(
  {
    name: 'outfitSuggestionsFlow',
    inputSchema: OutfitSuggestionsInputSchema,
    outputSchema: OutfitSuggestionsOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
