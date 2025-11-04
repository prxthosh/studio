'use client';

import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { getTripItinerary } from '@/app/actions';
import { Loader2, Wand2 } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { useToast } from '@/hooks/use-toast';

const TripPreferencesSchema = z.object({
  interests: z.string().min(3, "Please tell us more about your interests."),
  budget: z.string({ required_error: "Please select a budget." }),
  duration: z.string().min(3, "Please specify trip duration."),
  destinationType: z.string().optional(),
  travelStyle: z.string().optional(),
});

type TripPreferences = z.infer<typeof TripPreferencesSchema>;

export default function TripPlannerForm() {
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<string | null>(null);
  const { toast } = useToast();

  const form = useForm<TripPreferences>({
    resolver: zodResolver(TripPreferencesSchema),
    defaultValues: {
      interests: '',
      duration: '1 week',
      destinationType: 'Any',
      travelStyle: 'Balanced',
      budget: 'medium',
    },
  });

  const onSubmit = async (data: TripPreferences) => {
    setLoading(true);
    setResult(null);

    const formData = new FormData();
    Object.entries(data).forEach(([key, value]) => {
      if (value) {
        formData.append(key, value as string);
      }
    });

    const response = await getTripItinerary(formData);

    if (response.error) {
        toast({
            variant: "destructive",
            title: "Error",
            description: response.error,
        });
    } else if (response.itinerary) {
      setResult(response.itinerary);
    }
    setLoading(false);
  };

  return (
    <div className="space-y-8">
      <Card>
        <CardContent className="p-6">
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
              <FormField
                control={form.control}
                name="interests"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>What are your interests?</FormLabel>
                    <FormControl>
                      <Input placeholder="e.g., history, nature, food, art" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <FormField
                  control={form.control}
                  name="budget"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Budget</FormLabel>
                      <Select onValueChange={field.onChange} defaultValue={field.value}>
                        <FormControl>
                          <SelectTrigger>
                            <SelectValue placeholder="Select your budget" />
                          </SelectTrigger>
                        </FormControl>
                        <SelectContent>
                          <SelectItem value="low">Budget-friendly</SelectItem>
                          <SelectItem value="medium">Balanced</SelectItem>
                          <SelectItem value="high">Luxury</SelectItem>
                        </SelectContent>
                      </Select>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="duration"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Trip Duration</FormLabel>
                      <FormControl>
                        <Input placeholder="e.g., 3 days, 1 week" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              </div>
              <Button type="submit" disabled={loading} className="w-full md:w-auto">
                {loading ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <Wand2 className="mr-2 h-4 w-4" />}
                Generate Itinerary
              </Button>
            </form>
          </Form>
        </CardContent>
      </Card>
      
      {loading && (
        <div className="text-center text-muted-foreground flex items-center justify-center">
          <Loader2 className="mr-2 h-5 w-5 animate-spin" />
          Crafting your perfect trip...
        </div>
      )}

      {result && (
        <Card className="shadow-xl">
          <CardHeader>
            <CardTitle>Your Personalized Itinerary</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4 text-sm text-foreground/90 whitespace-pre-wrap font-sans">{result}</div>
          </CardContent>
        </Card>
      )}
    </div>
  );
}
