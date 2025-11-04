'use server';

/**
 * @fileOverview This file defines a Genkit flow for generating personalized trip itineraries based on user preferences.
 *
 * The flow takes user preferences as input and returns a personalized trip itinerary.
 * - generateTripItinerary - A function that handles the generation of trip itineraries.
 * - TripPreferencesInput - The input type for the generateTripItinerary function.
 * - TripItineraryOutput - The return type for the generateTripItinerary function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const TripPreferencesInputSchema = z.object({
  interests: z
    .string()
    .describe('The user\'s interests (e.g., history, nature, food).'),
  budget: z.string().describe('The user\'s budget (e.g., low, medium, high).'),
  duration: z.string().describe('The desired duration of the trip (e.g., 3 days, 1 week).'),
  destinationType: z
    .string()
    .optional()
    .describe('The type of destination (e.g., city, beach, mountains).'),
  travelStyle: z
    .string()
    .optional()
    .describe('The user\'s preferred travel style (e.g., luxury, adventure, budget).'),
});

export type TripPreferencesInput = z.infer<typeof TripPreferencesInputSchema>;

const TripItineraryOutputSchema = z.object({
  itinerary: z.string().describe('A personalized trip itinerary based on the user\'s preferences.'),
});

export type TripItineraryOutput = z.infer<typeof TripItineraryOutputSchema>;

export async function generateTripItinerary(
  input: TripPreferencesInput
): Promise<TripItineraryOutput> {
  return generateTripItineraryFlow(input);
}

const prompt = ai.definePrompt({
  name: 'personalizedTripPrompt',
  input: {schema: TripPreferencesInputSchema},
  output: {schema: TripItineraryOutputSchema},
  prompt: `You are an expert travel agent specializing in creating personalized trip itineraries.

You will use the user's preferences to generate a detailed and engaging trip itinerary.

Consider the user's interests, budget, and duration when planning the trip.

Interests: {{{interests}}}
Budget: {{{budget}}}
Duration: {{{duration}}}
{{#if destinationType}}
Destination Type: {{{destinationType}}}
{{/if}}
{{#if travelStyle}}
Travel Style: {{{travelStyle}}}
{{/if}}

Generate a trip itinerary that is tailored to the user's preferences. The itinerary should include specific destinations, activities, and recommendations. Be creative and engaging.
`,
});

const generateTripItineraryFlow = ai.defineFlow(
  {
    name: 'generateTripItineraryFlow',
    inputSchema: TripPreferencesInputSchema,
    outputSchema: TripItineraryOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
