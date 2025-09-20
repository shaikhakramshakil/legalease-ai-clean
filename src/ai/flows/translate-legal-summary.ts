'use server';

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const TranslateLegalSummaryInputSchema = z.object({
  englishSummary: z.string(),
});
export type TranslateLegalSummaryInput = z.infer<
  typeof TranslateLegalSummaryInputSchema
>;

const TranslateLegalSummaryOutputSchema = z.object({
  hindiSummary: z.string(),
});
export type TranslateLegalSummaryOutput = z.infer<
  typeof TranslateLegalSummaryOutputSchema
>;

export async function translateLegalSummary(
  input: TranslateLegalSummaryInput
): Promise<TranslateLegalSummaryOutput> {
  return translateLegalSummaryFlow(input);
}

const prompt = ai.definePrompt({
  name: 'translateLegalSummaryPrompt',
  input: {schema: TranslateLegalSummaryInputSchema},
  output: {schema: TranslateLegalSummaryOutputSchema},
  prompt: ``,
});

const translateLegalSummaryFlow = ai.defineFlow(
  {
    name: 'translateLegalSummaryFlow',
    inputSchema: TranslateLegalSummaryInputSchema,
    outputSchema: TranslateLegalSummaryOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
