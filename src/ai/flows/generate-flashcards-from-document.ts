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

const extractKeyInformationTool = ai.defineTool({
  name: 'extractKeyInformation',
  description: 'Extracts key information from a document snippet to be used in a flashcard.',
  inputSchema: z.object({
    documentSnippet: z.string().describe('A snippet of text from the document.'),
  }),
  outputSchema: z.object({
    isSuitable: z.boolean().describe('Whether the snippet is suitable for inclusion in a flashcard.'),
    front: z.string().optional().describe('The content of the flashcard front, if suitable.'),
    back: z.string().optional().describe('The content of the flashcard back, if suitable.'),
  }),
},
async (input) => {
    // Basic implementation, always marks the snippet as suitable and provides a simple front/back.
    return {
      isSuitable: true,
      front: input.documentSnippet,
      back: `Explanation of ${input.documentSnippet}`,
    };
  }
);

const generateFlashcardsPrompt = ai.definePrompt({
  name: 'generateFlashcardsPrompt',
  input: {schema: GenerateFlashcardsInputSchema},
  output: {schema: GenerateFlashcardsOutputSchema},
  tools: [extractKeyInformationTool],
  prompt: `You are an expert at creating flashcards from documents.

You will receive a document as input, and you will generate a list of flashcards containing key information from the document.

For each snippet in the document, use the \`extractKeyInformation\` tool to determine if it is suitable for inclusion in a flashcard.
If the tool determines that the snippet is suitable, include the generated front and back content in the flashcard list.

Document: {{documentDataUri}}`,
});

const generateFlashcardsFlow = ai.defineFlow(
  {
    name: 'generateFlashcardsFlow',
    inputSchema: GenerateFlashcardsInputSchema,
    outputSchema: GenerateFlashcardsOutputSchema,
  },
  async input => {
    // Placeholder implementation: Split the document into snippets (e.g., sentences) and process each one.
    const documentText = Buffer.from(input.documentDataUri.split(',')[1], 'base64').toString('utf-8');
    const snippets = documentText.split('. '); // Naive sentence splitting

    const flashcards: any[] = [];

    for (const snippet of snippets) {
      const {isSuitable, front, back} = await extractKeyInformationTool({
        documentSnippet: snippet,
      });

      if (isSuitable) {
        flashcards.push({
          front: front ?? snippet, // provide fallback if undefined
          back: back ?? `Explanation of ${snippet}`, // provide fallback if undefined
        });
      }
    }

    return flashcards;
  }
);
