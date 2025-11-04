import { Plane } from 'lucide-react';
import Link from 'next/link';

export default function Footer() {
  return (
    <footer id="contact" className="border-t border-border/40 bg-secondary">
      <div className="container py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center md:text-left">
          <div className="flex justify-center md:justify-start items-center gap-2">
            <Plane className="h-6 w-6 text-primary" />
            <span className="font-bold font-headline">Wanderlust Explorer</span>
          </div>
          <div className="flex flex-col items-center gap-2 text-sm">
            <div className="flex gap-4 text-muted-foreground">
              <Link href="#" className="hover:text-primary">Privacy Policy</Link>
              <Link href="#" className="hover:text-primary">Terms & Conditions</Link>
            </div>
          </div>
          <div className="flex flex-col items-center md:items-end gap-1 text-sm text-muted-foreground">
            <p>Phone: +91 773622289X</p>
            <p>Website: www.exploreX.com</p>
          </div>
        </div>
        <div className="text-center text-xs text-muted-foreground mt-8 pt-8 border-t">
          © {new Date().getFullYear()} Wanderlust Explorer. All rights reserved.
        </div>
      </div>
    </footer>
  );
}
