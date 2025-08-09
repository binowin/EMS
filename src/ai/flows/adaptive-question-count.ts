'use server';

/**
 * @fileOverview Adjusts the number of questions in each section of the JFT-Basic exam.
 *
 * - adjustQuestionCount - A function that adjusts the number of questions based on data analysis.
 * - AdjustQuestionCountInput - The input type for the adjustQuestionCount function.
 * - AdjustQuestionCountOutput - The return type for the adjustQuestionCount function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const AdjustQuestionCountInputSchema = z.object({
  totalQuestions: z.number().describe('The total number of questions for the exam.'),
  scriptAndVocabTarget: z.number().describe('The target number of questions for the Script and Vocabulary section.'),
  conversationAndExpressionWeight: z.number().describe('The weight for the Conversation and Expression section.'),
  listeningComprehensionWeight: z.number().describe('The weight for the Listening Comprehension section.'),
  readingComprehensionWeight: z.number().describe('The weight for the Reading Comprehension section.'),
});
export type AdjustQuestionCountInput = z.infer<typeof AdjustQuestionCountInputSchema>;

const AdjustQuestionCountOutputSchema = z.object({
  scriptAndVocabulary: z.number().describe('The adjusted number of questions for the Script and Vocabulary section.'),
  conversationAndExpression: z.number().describe('The adjusted number of questions for the Conversation and Expression section.'),
  listeningComprehension: z.number().describe('The adjusted number of questions for the Listening Comprehension section.'),
  readingComprehension: z.number().describe('The adjusted number of questions for the Reading Comprehension section.'),
});
export type AdjustQuestionCountOutput = z.infer<typeof AdjustQuestionCountOutputSchema>;

export async function adjustQuestionCount(input: AdjustQuestionCountInput): Promise<AdjustQuestionCountOutput> {
  return adjustQuestionCountFlow(input);
}

const prompt = ai.definePrompt({
  name: 'adjustQuestionCountPrompt',
  input: {schema: AdjustQuestionCountInputSchema},
  output: {schema: AdjustQuestionCountOutputSchema},
  prompt: `You are an expert in exam design, specifically for the JFT-Basic exam. Given the total number of questions for the exam and the target number of questions for the Script and Vocabulary section, you will dynamically adjust the number of questions in each section to match the official guidelines.

Total Questions: {{{totalQuestions}}}
Script and Vocabulary Target: {{{scriptAndVocabTarget}}}
Conversation and Expression Weight: {{{conversationAndExpressionWeight}}}
Listening Comprehension Weight: {{{listeningComprehensionWeight}}}
Reading Comprehension Weight: {{{readingComprehensionWeight}}}

Adjust the number of questions for each section based on the provided weights, ensuring the total number of questions matches the specified total. The weights represent the proportion of questions each section should have relative to the others. Return the adjusted number of questions for each section.

Ensure that the Script and Vocabulary section has approximately {{{scriptAndVocabTarget}}} questions.
Conversation and Expression Questions: {{{conversationAndExpressionWeight}}}
Listening Comprehension Questions: {{{listeningComprehensionWeight}}}
Reading Comprehension Questions: {{{readingComprehensionWeight}}}`,
});

const adjustQuestionCountFlow = ai.defineFlow(
  {
    name: 'adjustQuestionCountFlow',
    inputSchema: AdjustQuestionCountInputSchema,
    outputSchema: AdjustQuestionCountOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
