import Image from 'next/image';
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import { PlaceHolderImages } from '@/lib/placeholder-images';

export default function Hero() {
  const heroImage = PlaceHolderImages.find(p => p.id === 'hero-background');

  return (
    <section className="relative h-[60vh] md:h-[calc(100vh-4rem)] w-full flex items-center justify-center text-center text-white">
      {heroImage && (
        <Image
          src={heroImage.imageUrl}
          alt={heroImage.description}
          fill
          className="object-cover -z-10 brightness-[.6]"
          priority
          data-ai-hint={heroImage.imageHint}
        />
      )}
      <div className="container max-w-4xl mx-auto p-4 animate-fade-in-up">
        <h1 className="text-4xl md:text-6xl font-extrabold tracking-tight font-headline uppercase text-white">
          EXPLORE YOUR WORLD
        </h1>
        <p className="mt-4 text-lg md:text-xl italic text-white/90">
          Adventure Awaits Everywhere!
        </p>
        <Button asChild size="lg" className="mt-8">
          <Link href="#trip-planner">Find Your Dream Trip</Link>
        </Button>
      </div>
    </section>
  );
}
