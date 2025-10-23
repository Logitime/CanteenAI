'use server';
/**
 * @fileOverview A sentiment analysis AI agent that analyzes facial expressions from video.
 *
 * - analyzeSentimentFromFacialExpressions - A function that handles the sentiment analysis process.
 * - AnalyzeSentimentFromFacialExpressionsInput - The input type for the analyzeSentimentFromFacialExpressions function.
 * - AnalyzeSentimentFromFacialExpressionsOutput - The return type for the analyzeSentimentFromFacialExpressions function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const AnalyzeSentimentFromFacialExpressionsInputSchema = z.object({
  videoDataUri: z
    .string()
    .describe(
      'A video of a person, as a data URI that must include a MIME type and use Base64 encoding. Expected format: \'data:<mimetype>;base64,<encoded_data>\'.' 
    ),
});
export type AnalyzeSentimentFromFacialExpressionsInput = z.infer<typeof AnalyzeSentimentFromFacialExpressionsInputSchema>;

const AnalyzeSentimentFromFacialExpressionsOutputSchema = z.object({
  sentiment: z.string().describe('The overall sentiment detected from the facial expressions in the video.'),
  positiveEmotion: z.number().describe('The percentage of positive emotions detected in the video.'),
  negativeEmotion: z.number().describe('The percentage of negative emotions detected in the video.'),
});
export type AnalyzeSentimentFromFacialExpressionsOutput = z.infer<typeof AnalyzeSentimentFromFacialExpressionsOutputSchema>;

export async function analyzeSentimentFromFacialExpressions(input: AnalyzeSentimentFromFacialExpressionsInput): Promise<AnalyzeSentimentFromFacialExpressionsOutput> {
  return analyzeSentimentFromFacialExpressionsFlow(input);
}

const prompt = ai.definePrompt({
  name: 'analyzeSentimentFromFacialExpressionsPrompt',
  input: {schema: AnalyzeSentimentFromFacialExpressionsInputSchema},
  output: {schema: AnalyzeSentimentFromFacialExpressionsOutputSchema},
  prompt: `You are an AI expert in analyzing facial expressions to determine sentiment.

You will analyze the video provided and determine the overall sentiment expressed by the person in the video.

You will also quantify the percentage of positive and negative emotions detected.

Analyze the following video:
{{media url=videoDataUri}}`,
});

const analyzeSentimentFromFacialExpressionsFlow = ai.defineFlow(
  {
    name: 'analyzeSentimentFromFacialExpressionsFlow',
    inputSchema: AnalyzeSentimentFromFacialExpressionsInputSchema,
    outputSchema: AnalyzeSentimentFromFacialExpressionsOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
