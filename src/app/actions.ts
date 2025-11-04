'use server';

import { generateTripItinerary, type TripPreferencesInput } from '@/ai/flows/personalized-trip-planning';
import { z } from 'zod';

const TripPreferencesSchema = z.object({
  interests: z.string().min(3, "Please tell us more about your interests."),
  budget: z.string(),
  duration: z.string().min(1, "Please specify trip duration."),
  destinationType: z.string().optional(),
  travelStyle: z.string().optional(),
});

export async function getTripItinerary(formData: FormData) {
  const data = Object.fromEntries(formData);
  const parsed = TripPreferencesSchema.safeParse(data);

  if (!parsed.success) {
    const issues = parsed.error.issues.map((issue) => issue.message).join(' ');
    return { error: `Invalid input: ${issues}` };
  }

  try {
    const result = await generateTripItinerary(parsed.data as TripPreferencesInput);
    return { itinerary: result.itinerary };
  } catch (e) {
    console.error(e);
    return { error: 'An unexpected error occurred while generating your itinerary. Please try again.' };
  }
}
