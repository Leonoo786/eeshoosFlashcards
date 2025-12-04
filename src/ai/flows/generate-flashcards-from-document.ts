'use server';
/**
 * @fileOverview Generates flashcards from a document using AI.
 *
 * - generateFlashcards - A function that takes a document as input and returns a list of flashcards.
 * - GenerateFlashcardsInput - The input type for the generateFlashcards function.
 * - GenerateFlashcardsOutput - The return type for the generateFlashcards function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GenerateFlashcardsInputSchema = z.object({
  documentDataUri: z
    .string()
    .describe(
      'The document to generate flashcards from, as a data URI that must include a MIME type and use Base64 encoding. Expected format: \'data:<mimetype>;base64,<encoded_data>\'.' // keep the backslashes
    ),
});
export type GenerateFlashcardsInput = z.infer<typeof GenerateFlashcardsInputSchema>;

const FlashcardSchema = z.object({
  front: z.string().describe('The content of the flashcard front.'),
  back: z.string().describe('The content of the flashcard back.'),
});

const GenerateFlashcardsOutputSchema = z.array(FlashcardSchema);
export type GenerateFlashcardsOutput = z.infer<typeof GenerateFlashcardsOutputSchema>;

export async function generateFlashcards(input: GenerateFlashcardsInput): Promise<GenerateFlashcardsOutput> {
  return generateFlashcardsFlow(input);
}

const generateFlashcardsPrompt = ai.definePrompt({
  name: 'generateFlashcardsPrompt',
  input: {schema: GenerateFlashcardsInputSchema},
  output: {schema: GenerateFlashcardsOutputSchema},
  prompt: `You are an expert at creating flashcards from documents.

You will receive a document as input, and you will generate a list of 5-10 high-quality flashcards containing key information from the document. Each flashcard should capture a single, important concept, term, or fact from the material.

- The "front" of the card should be a question, a term, or a key concept.
- The "back" of the card should be the corresponding answer, definition, or explanation.

Analyze the provided document and extract the most important information to create the flashcards.

Document: {{media url=documentDataUri}}`,
});

const generateFlashcardsFlow = ai.defineFlow(
  {
    name: 'generateFlashcardsFlow',
    inputSchema: GenerateFlashcardsInputSchema,
    outputSchema: GenerateFlashcardsOutputSchema,
  },
  async input => {
    const {output} = await generateFlashcardsPrompt(input);
    return output || [];
  }
);
