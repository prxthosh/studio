import { Plane, Instagram, Twitter, Facebook } from 'lucide-react';
import Link from 'next/link';

export default function Footer() {
  return (
    <footer id="contact" className="border-t border-border/40 bg-secondary">
      <div className="container py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center md:text-left">
          <div className="flex justify-center md:justify-start items-center gap-2">
            <Plane className="h-6 w-6 text-primary" />
            <span className="font-bold font-headline">Explore Travel</span>
          </div>
          <div className="flex flex-col items-center gap-2 text-sm">
            <div className="flex gap-4 text-muted-foreground">
              <Link href="#" className="hover:text-primary">Privacy Policy</Link>
              <Link href="#" className="hover:text-primary">Terms & Conditions</Link>
            </div>
             <div className="flex gap-4 mt-4">
              <Link href="https://www.instagram.com/exp.lorextravel/" target="_blank" rel="noopener noreferrer">
                <Instagram className="h-6 w-6 text-muted-foreground hover:text-primary" />
              </Link>
              <Link href="https://x.com/exp_lorextravel" target="_blank" rel="noopener noreferrer">
                <Twitter className="h-6 w-6 text-muted-foreground hover:text-primary" />
              </Link>
              <Link href="#" target="_blank" rel="noopener noreferrer">
                <Facebook className="h-6 w-6 text-muted-foreground hover:text-primary" />
              </Link>
            </div>
          </div>
          <div className="flex flex-col items-center md:items-end gap-1 text-sm text-muted-foreground">
            <p>Phone: +91 773622289X</p>
            <p>Website: www.exploreX.com</p>
          </div>
        </div>
        <div className="text-center text-xs text-muted-foreground mt-8 pt-8 border-t">
          © {new Date().getFullYear()} Explore Travel. All rights reserved.
        </div>
      </div>
    </footer>
  );
}
