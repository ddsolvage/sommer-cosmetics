import Link from 'next/link';
import { Mountain } from 'lucide-react';

const navLinks = [
  { href: "/services", label: "Services" },
  { href: "/prices", label: "Prices" },
  { href: "/academy", label: "Academy" },
  { href: "/gallery", label: "Gallery" },
  { href: "/contact", label: "Contact" },
];

export function Footer() {
  return (
    <footer className="bg-secondary text-secondary-foreground">
      <div className="max-w-screen-xl mx-auto py-12 px-4 sm:px-6 lg:py-16 lg:px-8">
        <div className="xl:grid xl:grid-cols-3 xl:gap-8">
          <div className="space-y-8 xl:col-span-1">
            <Link href="/" className="flex items-center space-x-2">
              <Mountain className="h-8 w-8 text-primary" />
              <span className="font-bold text-2xl">Scaffold Pro</span>
            </Link>
            <p className="text-sm text-muted-foreground">
              A multi-page, mobile-first website scaffold built for stability and predictability.
            </p>
          </div>
          <div className="mt-12 grid grid-cols-2 gap-8 xl:mt-0 xl:col-span-2">
            <div className="md:grid md:grid-cols-2 md:gap-8">
              <div>
                <h3 className="text-sm font-semibold tracking-wider uppercase">Solutions</h3>
                <ul className="mt-4 space-y-4">
                  {navLinks.slice(0, 3).map((link) => (
                    <li key={link.href}>
                      <Link href={link.href} className="text-base text-muted-foreground hover:text-primary">
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="mt-12 md:mt-0">
                <h3 className="text-sm font-semibold tracking-wider uppercase">Support</h3>
                <ul className="mt-4 space-y-4">
                  {navLinks.slice(3).map((link) => (
                    <li key={link.href}>
                      <Link href={link.href} className="text-base text-muted-foreground hover:text-primary">
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
            <div className="md:grid md:grid-cols-1 md:gap-8">
               <div>
                <h3 className="text-sm font-semibold tracking-wider uppercase">Legal</h3>
                <ul className="mt-4 space-y-4">
                  <li>
                    <Link href="#" className="text-base text-muted-foreground hover:text-primary">Privacy Policy</Link>
                  </li>
                  <li>
                    <Link href="#" className="text-base text-muted-foreground hover:text-primary">Terms of Service</Link>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
        <div className="mt-12 border-t border-border pt-8">
          <p className="text-base text-muted-foreground text-center">&copy; {new Date().getFullYear()} Scaffold Pro. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
