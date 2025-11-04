import { Package, Star, Headphones } from 'lucide-react';

const highlights = [
  { icon: Package, text: 'Curated Itineraries' },
  { icon: Star, text: '4-Star Accommodations' },
  { icon: Headphones, text: '24/7 Expert Support' },
];

export default function Highlights() {
  return (
    <section id="about" className="py-12 md:py-20 bg-secondary">
      <div className="container">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
          {highlights.map((highlight, index) => (
            <div key={index} className="flex flex-col items-center gap-4">
              <div className="bg-background p-4 rounded-full shadow-md">
                <highlight.icon className="h-8 w-8 text-primary" />
              </div>
              <p className="font-semibold text-lg italic text-muted-foreground">{highlight.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
