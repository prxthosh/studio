import Image from 'next/image';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import Link from 'next/link';

const destinations = [
  { id: 'dest-europe', name: 'European Capitals', href: '#' },
  { id: 'dest-asia', name: 'Asian Adventures', href: '#' },
  { id: 'dest-africa', name: 'African Adventures', href: '#' },
  { id: 'dest-america', name: 'American Journeys', href: '#' },
];

export default function Destinations() {
  return (
    <section id="destinations" className="py-12 md:py-20">
      <div className="container">
        <h2 className="text-3xl font-bold text-center mb-10 font-headline">Discover Our Popular Destinations</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {destinations.map((dest) => {
            const image = PlaceHolderImages.find(p => p.id === dest.id);
            return (
              <Link href={dest.href} key={dest.id} className="group relative h-96 w-full overflow-hidden rounded-lg shadow-lg block">
                {image && (
                  <Image
                    src={image.imageUrl}
                    alt={dest.name}
                    fill
                    className="object-cover transition-transform duration-500 group-hover:scale-110"
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                    data-ai-hint={image.imageHint}
                  />
                )}
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent" />
                <div className="absolute bottom-0 left-0 p-6">
                  <h3 className="text-2xl font-bold text-white font-headline">{dest.name}</h3>
                </div>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}
