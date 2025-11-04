import TripPlannerForm from '@/components/trip-planner-form';

export default function TripPlannerSection() {
  return (
    <section id="trip-planner" className="py-12 md:py-20 bg-secondary">
      <div className="container max-w-4xl mx-auto">
        <div className="text-center mb-10">
            <h2 className="text-3xl font-bold font-headline">Plan Your Perfect Trip</h2>
            <p className="text-muted-foreground mt-2">Let our AI craft a personalized itinerary just for you.</p>
        </div>
        <TripPlannerForm />
      </div>
    </section>
  );
}
