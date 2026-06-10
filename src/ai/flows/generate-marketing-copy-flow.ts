'use server';
/**
 * @fileOverview A Genkit flow for generating marketing copy for AlBadr Woodworks.
 *
 * - generateMarketingCopy - A function that handles the marketing copy generation process.
 * - GenerateMarketingCopyInput - The input type for the generateMarketingCopy function.
 * - GenerateMarketingCopyOutput - The return type for the generateMarketingCopy function.
 */

import { ai } from '@/ai/genkit';
import { z } from 'genkit';

const GenerateMarketingCopyInputSchema = z.object({
  contentType: z
    .enum([
      'productDescription',
      'heroHeadline',
      'aboutUsSection',
      'sustainabilitySection',
      'projectHighlight',
      'callToAction',
      'navbarItem',
      'footerContent',
      'generalMarketing',
    ])
    .describe('The type of marketing content to generate (e.g., product description, hero headline).'),
  keywords: z.string().optional().describe('Comma-separated keywords or phrases to include in the copy.'),
  tone: z.string().default('luxury, authoritative, trustworthy').describe('The desired tone for the copy (e.g., luxury, inspiring, concise).'),
  targetAudience: z
    .string()
    .optional()
    .describe('The specific target audience for this copy (e.g., contractors, interior designers, homeowners).'),
  length: z.enum(['short', 'medium', 'long']).default('medium').describe('Desired length of the generated copy.'),
  productName: z.string().optional().describe('Required if contentType is productDescription. The name of the product.'),
  productDetails: z.string().optional().describe('Required if contentType is productDescription. Specific details about the product.'),
  sectionTitle: z.string().optional().describe('Required if contentType is aboutUsSection or sustainabilitySection. The title of the section.'),
});
export type GenerateMarketingCopyInput = z.infer<typeof GenerateMarketingCopyInputSchema>;

const GenerateMarketingCopyOutputSchema = z.object({
  copy: z.string().describe('The generated marketing copy.'),
});
export type GenerateMarketingCopyOutput = z.infer<typeof GenerateMarketingCopyOutputSchema>;

export async function generateMarketingCopy(input: GenerateMarketingCopyInput): Promise<GenerateMarketingCopyOutput> {
  return generateMarketingCopyFlow(input);
}

const prompt = ai.definePrompt({
  name: 'generateMarketingCopyPrompt',
  input: { schema: GenerateMarketingCopyInputSchema },
  output: { schema: GenerateMarketingCopyOutputSchema },
  prompt: `You are an expert marketing copywriter for AlBadr Woodworks, a leading luxury wood products company in Saudi Arabia. Your goal is to create compelling, brand-aligned marketing copy that reflects the company's commitment to craftsmanship, quality, and trust.

AlBadr Woodworks specializes in engineering and supplying high-quality wood panels, including MDF, Plywood, natural wood veneers, and specialized fire/moisture-resistant boards. We use premium raw materials from Europe and advanced manufacturing techniques in our factories in Riyadh and Jeddah. Our target audience includes contractors, interior designers, carpenters, and project owners in Saudi Arabia.

Our brand aesthetic emphasizes luxury, elegance, and a clean visual style, inspired by Unilam.sa, using white, light grey, black, and natural wood tones. Content should be precise, impactful, and convey a sense of superior quality and reliability.

Generate marketing copy based on the following specifications:

Content Type: {{{contentType}}}
{{#if productName}}Product Name: {{{productName}}}{{/if}}
{{#if productDetails}}Product Details: {{{productDetails}}}{{/if}}
{{#if sectionTitle}}Section Title: {{{sectionTitle}}}{{/if}}
Keywords: {{{keywords}}}{{#unless keywords}}None specified. Focus on general brand values.{{/unless}}
Tone: {{{tone}}}
Target Audience: {{{targetAudience}}}{{#unless targetAudience}}General luxury market.{{/unless}}
Length: {{{length}}}

Ensure the copy is engaging, highlights our premium offerings, and resonates with a Saudi Arabian audience, emphasizing our local presence and international quality standards. Focus on building trust and showcasing the sophistication of our wood solutions.

{{#if (eq contentType 'productDescription')}}
  Provide a detailed and appealing description for the product.
{{/if}}
{{#if (eq contentType 'heroHeadline')}}
  Craft a powerful, short headline suitable for a homepage hero section, accompanied by a very brief subheading.
{{/if}}
{{#if (eq contentType 'aboutUsSection')}}
  Write compelling content for an 'About Us' section, focusing on our legacy, vision, and commitment.
{{/if}}
{{#if (eq contentType 'sustainabilitySection')}}
  Develop content for a 'Sustainability' section, highlighting our eco-friendly practices and responsible sourcing.
{{/if}}
{{#if (eq contentType 'projectHighlight')}}
  Create a short, impactful description for a project highlight, including location and key benefits.
{{/if}}
{{#if (eq contentType 'callToAction')}}
  Generate a concise and action-oriented call-to-action phrase or button text.
{{/if}}
{{#if (eq contentType 'navbarItem')}}
  Suggest a clear and concise label for a navigation bar item.
{{/if}}
{{#if (eq contentType 'footerContent')}}
  Provide brief, informative text suitable for a footer section, such as a company motto or a short statement about commitment.
{{/if}}
{{#if (eq contentType 'generalMarketing')}}
  Generate general marketing text suitable for various brand communications.
{{/if}}
`,
});

const generateMarketingCopyFlow = ai.defineFlow(
  {
    name: 'generateMarketingCopyFlow',
    inputSchema: GenerateMarketingCopyInputSchema,
    outputSchema: GenerateMarketingCopyOutputSchema,
  },
  async (input) => {
    const { output } = await prompt(input);
    return output!;
  },
);
