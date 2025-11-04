import { Button } from '@/components/ui/button';
import Link from 'next/link';

export default function Cta() {
  return (
    <section className="py-20 md:py-28 text-center bg-accent text-accent-foreground">
      <div className="container">
        <h2 className="text-3xl md:text-4xl font-extrabold font-headline">Ready? Explore the World.</h2>
        <p className="mt-4 text-lg md:text-xl text-accent-foreground/80">Build Your Custom Trip!</p>
        <Button asChild size="lg" className="mt-8 bg-primary-foreground text-primary hover:bg-primary-foreground/90">
          <Link href="#trip-planner">Book Now</Link>
        </Button>
      </div>
    </section>
  );
}
