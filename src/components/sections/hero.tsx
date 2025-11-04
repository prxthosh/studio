'use client';

import { Button } from '@/components/ui/button';
import Link from 'next/link';

export default function Hero() {
  return (
    <section 
      className="relative h-[60vh] md:h-[calc(100vh-4rem)] w-full flex items-center justify-center text-center text-white bg-cover bg-center"
      style={{ backgroundImage: "url('/Tower_Bridge_at_Dawn.jpg')" }}
    >
      <div className="absolute inset-0 bg-black/40 -z-10" />
      <div className="container max-w-4xl mx-auto p-4 animate-fade-in-up">
        <h1 className="text-4xl md:text-6xl font-extrabold tracking-tight font-headline uppercase">
          Explore Your World
        </h1>
        <p className="mt-4 text-lg md:text-xl italic">
          Adventure Awaits Everywhere!
        </p>
        <Button asChild size="lg" className="mt-8">
          <Link href="#trip-planner">Find Your Dream Trip</Link>
        </Button>
      </div>
    </section>
  );
}
