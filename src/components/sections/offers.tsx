import Image from 'next/image';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Card, CardContent } from '@/components/ui/card';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { Badge } from '@/components/ui/badge';

const offers = [
  {
    id: 'offer-italy',
    title: 'Italian Escape',
    details: '7 Days – 20% OFF',
    description: 'Explore the ancient ruins of Rome, the romantic canals of Venice, and the stunning art of Florence.',
    review: '"An unforgettable experience! The culture, the food, the sights... simply breathtaking."',
    traveler: { name: 'Alex Johnson', avatarId: 'avatar-1' }
  },
  {
    id: 'offer-thailand',
    title: 'Thai Adventure',
    details: '10 Days – 15% OFF',
    description: 'Discover bustling Bangkok, pristine beaches in Phuket, and lush jungles in Chiang Mai.',
    review: '"The perfect blend of adventure and relaxation. The local guides were fantastic!"',
    traveler: { name: 'Samantha Lee', avatarId: 'avatar-2' }
  }
];

export default function Offers() {
  return (
    <section id="offers" className="py-12 md:py-20 bg-secondary">
      <div className="container">
        <h2 className="text-3xl font-bold text-center mb-10 font-headline">Limited-Time Offers</h2>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {offers.map((offer) => {
            const image = PlaceHolderImages.find(p => p.id === offer.id);
            const avatarImage = PlaceHolderImages.find(p => p.id === offer.traveler.avatarId);
            return (
              <Card key={offer.id} className="overflow-hidden shadow-lg transition-shadow hover:shadow-xl flex flex-col">
                <div className="relative h-64 w-full">
                  {image && <Image src={image.imageUrl} alt={offer.title} fill className="object-cover" data-ai-hint={image.imageHint} />}
                  <Badge variant="destructive" className="absolute top-4 right-4 text-sm">{offer.details.split('–')[1].trim()}</Badge>
                </div>
                <CardContent className="p-6 flex flex-col justify-between flex-grow">
                  <div>
                    <h3 className="text-2xl font-bold font-headline">{offer.title}</h3>
                    <p className="text-sm text-muted-foreground mb-4">{offer.details.split('–')[0].trim()}</p>
                    <p className="text-sm mb-4">{offer.description}</p>
                    <blockquote className="border-l-2 border-primary pl-4 italic text-sm text-muted-foreground mb-4">
                      {offer.review}
                    </blockquote>
                  </div>
                  <div className="flex items-center gap-3 mt-4">
                    <Avatar>
                      {avatarImage && <AvatarImage src={avatarImage.imageUrl} alt={offer.traveler.name} data-ai-hint={avatarImage.imageHint} />}
                      <AvatarFallback>{offer.traveler.name.charAt(0)}</AvatarFallback>
                    </Avatar>
                    <span className="text-sm font-semibold">{offer.traveler.name}</span>
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
}
