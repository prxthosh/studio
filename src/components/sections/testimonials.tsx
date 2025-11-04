import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Card, CardContent } from '@/components/ui/card';
import { PlaceHolderImages } from '@/lib/placeholder-images';

const testimonials = [
  {
    name: 'David Billa',
    avatarId: 'avatar-3',
    quote: "The trip was perfectly organized. Wanderlust Explorer took care of everything, letting us just enjoy the moment. Can't wait for our next adventure with them!",
  },
  {
    name: 'Leo Das',
    avatarId: 'avatar-4',
    quote: 'An absolutely epic journey through the mountains. The custom itinerary was spot on, mixing challenging hikes with incredible cultural experiences. Highly recommended!',
  },
];

export default function Testimonials() {
  return (
    <section id="testimonials" className="py-12 md:py-20">
      <div className="container">
        <h2 className="text-3xl font-bold text-center mb-10 font-headline">What Our Travelers Say</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {testimonials.map((testimonial) => {
            const avatarImage = PlaceHolderImages.find(p => p.id === testimonial.avatarId);
            return (
              <Card key={testimonial.name} className="p-6 text-center shadow-lg bg-secondary border-none">
                <CardContent className="flex flex-col items-center p-0">
                  <Avatar className="w-20 h-20 mb-4 border-4 border-background">
                    {avatarImage && <AvatarImage src={avatarImage.imageUrl} alt={testimonial.name} data-ai-hint={avatarImage.imageHint}/>}
                    <AvatarFallback>{testimonial.name.charAt(0)}</AvatarFallback>
                  </Avatar>
                  <blockquote className="mb-4 italic text-muted-foreground">“{testimonial.quote}”</blockquote>
                  <p className="font-semibold">{testimonial.name}</p>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
}
