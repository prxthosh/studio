import Header from '@/components/header';
import Footer from '@/components/footer';
import Hero from '@/components/sections/hero';
import Highlights from '@/components/sections/highlights';
import Destinations from '@/components/sections/destinations';
import Offers from '@/components/sections/offers';
import Testimonials from '@/components/sections/testimonials';
import Cta from '@/components/sections/cta';
import TripPlannerSection from '@/components/sections/trip-planner-section';

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen bg-background text-foreground">
      <Header />
      <main className="flex-grow max-w-7xl mx-auto">
        <Hero />
        <Highlights />
        <Destinations />
        <Offers />
        <TripPlannerSection />
        <Testimonials />
        <Cta />
      </main>
      <Footer />
    </div>
  );
}
