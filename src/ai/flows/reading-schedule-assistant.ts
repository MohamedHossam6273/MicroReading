'use server';

/**
 * @fileOverview A reading schedule assistant AI agent.
 *
 * - readingScheduleAssistant - A function that helps users manage their reading schedule.
 * - ReadingScheduleAssistantInput - The input type for the readingScheduleAssistant function.
 * - ReadingScheduleAssistantOutput - The return type for the readingScheduleAssistant function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const ReadingScheduleAssistantInputSchema = z.object({
  storyTitle: z.string().describe('The title of the story.'),
  numberOfChapters: z.number().describe('The total number of chapters in the story.'),
  readingPace: z
    .string()
    .describe(
      'The desired reading pace, e.g., one chapter a day, three chapters a week. Expressed in Arabic.'
    ),
});
export type ReadingScheduleAssistantInput = z.infer<
  typeof ReadingScheduleAssistantInputSchema
>;

const ReadingScheduleAssistantOutputSchema = z.object({
  suggestedSchedule: z
    .string()
    .describe(
      'A suggested reading schedule based on the desired pace, including start and end dates and chapter assignments for each day/week. Expressed in Arabic.'
    ),
  notificationFrequency: z
    .string()
    .describe(
      'Suggested notification frequency to remind the user to read, e.g., daily, weekly. Expressed in Arabic.'
    ),
});
export type ReadingScheduleAssistantOutput = z.infer<
  typeof ReadingScheduleAssistantOutputSchema
>;

export async function readingScheduleAssistant(
  input: ReadingScheduleAssistantInput
): Promise<ReadingScheduleAssistantOutput> {
  return readingScheduleAssistantFlow(input);
}

const prompt = ai.definePrompt({
  name: 'readingScheduleAssistantPrompt',
  input: {schema: ReadingScheduleAssistantInputSchema},
  output: {schema: ReadingScheduleAssistantOutputSchema},
  prompt: `You are a reading schedule assistant that helps users manage their reading schedule for a particular story.

  The user wants to read the story "{{storyTitle}}" which has {{numberOfChapters}} chapters.

  The user wants to read at a pace of {{readingPace}}.

  Suggest a reading schedule based on the desired pace, including start and end dates and chapter assignments for each day/week. Also, suggest a notification frequency to remind the user to read.
  Make sure to respond in Arabic.
  `,
});

const readingScheduleAssistantFlow = ai.defineFlow(
  {
    name: 'readingScheduleAssistantFlow',
    inputSchema: ReadingScheduleAssistantInputSchema,
    outputSchema: ReadingScheduleAssistantOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
